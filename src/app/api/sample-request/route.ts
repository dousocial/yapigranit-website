import { NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { recordLeadEvent } from "@/lib/lead-event";
import { renderRows, sendMail } from "@/lib/email";
import { escapeHtml } from "@/lib/utils";
import {
  DENIZLI_DISTRICTS,
  SAMPLE_SHIPPING_PROVINCE,
} from "@/lib/data/sample-shipping";

const schema = z.object({
  customerType: z.enum(["bireysel", "kurumsal"]),
  companyName: z.string().optional(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  address: z.string().trim().min(10),
  // Teknik aksaklık nedeniyle şimdilik yalnızca Denizli il sınırları
  city: z.literal(SAMPLE_SHIPPING_PROVINCE),
  district: z.enum(DENIZLI_DISTRICTS),
  projectType: z.string().min(1),
  materials: z.string().min(1),
  notes: z.string().optional(),
  // KVKK onayı zorunlu — true olmalı
  consent: z
    .union([z.boolean(), z.literal("true")])
    .transform(Boolean)
    .refine((v) => v === true, { message: "KVKK onayı gereklidir" }),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.parse(body);

    try {
      await prisma.sampleRequest.create({
        data: {
          customerType: parsed.customerType,
          companyName: parsed.companyName,
          name: parsed.name,
          email: parsed.email,
          phone: parsed.phone,
          address: parsed.address,
          city: `${parsed.district} / ${parsed.city}`,
          projectType: parsed.projectType,
          materials: parsed.materials,
          notes: parsed.notes,
        },
      });
      await recordLeadEvent(req, "sample", { channel: body?.channel, page: body?.page });
    } catch (err) {
      console.error("[sample-request] veritabanına yazılamadı", err);
    }

    const mail = await sendMail({
      subject: `Yeni Numune Talebi — ${parsed.name}`,
      replyTo: parsed.email,
      html: `
        <h2>Yeni Numune Talebi</h2>
        <table cellpadding="0" cellspacing="0" style="font-family:system-ui;font-size:14px;width:100%;max-width:640px">
          ${renderRows({
            "Müşteri Tipi": parsed.customerType,
            Firma: parsed.companyName,
            "Ad Soyad": parsed.name,
            "E-posta": parsed.email,
            Telefon: parsed.phone,
            İl: parsed.city,
            İlçe: parsed.district,
            Adres: parsed.address,
            "Proje Tipi": parsed.projectType,
            "Numune Tercihleri": parsed.materials,
          })}
        </table>
        ${
          parsed.notes
            ? `<h3>Notlar</h3><p>${escapeHtml(parsed.notes).replace(/\n/g, "<br>")}</p>`
            : ""
        }
      `,
    });

    // Mail gitmediyse başvuru sessizce kaybolmasın — form hata göstersin
    if (!mail.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, errors: err.issues },
        { status: 400 },
      );
    }
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
