"use client";

import { useRef, useState } from "react";
import { SERVICES, UPLOAD, leadToText, type LeadInput } from "@/config/lead";
import { site, waLink } from "@/config/site";
import { Button } from "@/components/ui/Button";

type Props = { uploadsEnabled: boolean; maxMb: number };
type Errors = Partial<Record<"name" | "contact" | "files", string>>;

const fmtSize = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} МБ` : `${Math.ceil(b / 1024)} КБ`);

function waMessage(l: LeadInput) {
  return `${site.whatsappMessage}\n\n${leadToText(l)}`;
}

export function LeadForm({ uploadsEnabled, maxMb }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "wa" | "error">("idle");
  const [lastLead, setLastLead] = useState<LeadInput | null>(null);
  const [over, setOver] = useState(false);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)].slice(0, UPLOAD.maxFiles);
    const total = next.reduce((s, f) => s + f.size, 0);
    setErrors((e) => ({
      ...e,
      files: total > maxMb * 1024 * 1024 ? `Общий размер файлов больше ${maxMb} МБ — крупные файлы можно отправить в WhatsApp.` : undefined,
    }));
    setFiles(next);
  };

  const collect = (): LeadInput => {
    const fd = new FormData(formRef.current!);
    return {
      name: String(fd.get("name") || "").trim(),
      contact: String(fd.get("contact") || "").trim(),
      city: String(fd.get("city") || "").trim(),
      room: String(fd.get("room") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      services: fd.getAll("services").map(String),
    };
  };

  const validate = (l: LeadInput) => {
    const e: Errors = {};
    if (l.name.length < 2) e.name = "Укажите, как к вам обращаться";
    if (l.contact.replace(/\D/g, "").length < 6 && !/^@?\w{4,}$/.test(l.contact) && !/\S+@\S+\.\S+/.test(l.contact))
      e.contact = "Укажите телефон, WhatsApp, Telegram или email";
    if (errors.files) e.files = errors.files;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const lead = collect();
    if (!validate(lead)) {
      formRef.current?.querySelector<HTMLInputElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setLastLead(lead);

    if (!uploadsEnabled) {
      window.open(waLink(waMessage(lead)), "_blank", "noopener,noreferrer");
      setStatus("wa");
      return;
    }

    setStatus("sending");
    const fd = new FormData(formRef.current!);
    fd.delete("files");
    files.forEach((f) => fd.append("files", f, f.name));
    try {
      const r = await fetch("/api/lead", { method: "POST", body: fd });
      if (!r.ok) throw new Error(String(r.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" || status === "wa") {
    return (
      <div className="lead-form" aria-live="polite">
        <div className="lead-form__done">
          <p className="label label--soft">{status === "sent" ? "Заявка отправлена" : "Почти готово"}</p>
          <h3 className="h3">{status === "sent" ? "Спасибо! Мы получили материалы." : "Отправьте сообщение в WhatsApp"}</h3>
          <p className="body">
            {status === "sent"
              ? "Изучим задачу и свяжемся с вами, чтобы согласовать объём, стоимость и срок."
              : "Мы подготовили текст заявки в WhatsApp. Нажмите «Отправить» в чате и приложите планировку и референсы — так мы сможем оценить задачу."}
          </p>
          {lastLead && (
            <div>
              <Button href={waLink(waMessage(lastLead))} magnetic={false}>
                {status === "sent" ? "Написать в WhatsApp" : "Открыть WhatsApp ещё раз"}
              </Button>
            </div>
          )}
          <button className="label link-line" style={{ justifySelf: "start" }} onClick={() => setStatus("idle")}>
            Заполнить заново
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="lead-form" id="request-form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <div className="lead-form__head">
        <h3 id="form-title" className="lead-form__title">
          Заявка на одну комнату
        </h3>
        <span className="label label--soft">≈ 2 минуты</span>
      </div>

      <div className="field-row">
        <label className="field" data-invalid={!!errors.name}>
          <span className="field__label">Имя *</span>
          <input name="name" autoComplete="name" placeholder="Как к вам обращаться" aria-invalid={!!errors.name} aria-describedby="err-name" />
          {errors.name && <span id="err-name" className="field__error">{errors.name}</span>}
        </label>
        <label className="field" data-invalid={!!errors.contact}>
          <span className="field__label">Контакт *</span>
          <input
            name="contact"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+7 ··· WhatsApp / Telegram"
            aria-invalid={!!errors.contact}
            aria-describedby="err-contact"
          />
          {errors.contact && <span id="err-contact" className="field__error">{errors.contact}</span>}
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span className="field__label">Город</span>
          <input name="city" autoComplete="address-level2" placeholder="Алматы, Астана…" />
        </label>
        <label className="field">
          <span className="field__label">Помещение</span>
          <input name="room" placeholder="Например, гостиная 24 м²" />
        </label>
      </div>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: "0 0 22px" }}>
        <legend className="field__label">Что нужно</legend>
        <div className="choices">
          {SERVICES.map((s, i) => (
            <label className="choice" key={s}>
              <input type="checkbox" name="services" value={s} defaultChecked={i === 0} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="field__label">Комментарий</span>
        <textarea name="message" rows={3} placeholder="Сроки, стиль, количество ракурсов — всё, что важно" />
      </label>

      {uploadsEnabled ? (
        <div className="field">
          <span className="field__label">Планировка и референсы</span>
          <label
            className={`dropzone${over ? " is-over" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(true);
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setOver(false);
              addFiles(e.dataTransfer.files);
            }}
          >
            <input type="file" name="files" multiple accept={UPLOAD.accept} onChange={(e) => addFiles(e.target.files)} />
            <span>Перетащите файлы или нажмите, чтобы выбрать</span>
            <span className="label label--soft">
              PDF, JPG, PNG, DWG, ZIP · до {UPLOAD.maxFiles} файлов, до {maxMb} МБ
            </span>
          </label>
          {files.length > 0 && (
            <ul className="files">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`}>
                  <span>
                    {f.name} · {fmtSize(f.size)}
                  </span>
                  <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Удалить ${f.name}`}>
                    удалить
                  </button>
                </li>
              ))}
            </ul>
          )}
          {errors.files && <span className="field__error">{errors.files}</span>}
        </div>
      ) : (
        <p className="lead-form__note" style={{ marginTop: 0, marginBottom: 22 }}>
          Заявка откроется в WhatsApp с готовым текстом — планировку и референсы можно приложить прямо в чате.
        </p>
      )}

      <div className="hp" aria-hidden="true">
        <label>
          Компания
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" className="btn btn--block" disabled={status === "sending"}>
        <span>{status === "sending" ? "Отправляем…" : "Попробовать на одной комнате"}</span>
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </button>

      {status === "error" && (
        <p className="lead-form__status lead-form__status--err" role="alert">
          Не удалось отправить заявку. Попробуйте ещё раз или{" "}
          <a className="link-line" href={lastLead ? waLink(waMessage(lastLead)) : waLink()} target="_blank" rel="noopener noreferrer">
            напишите нам в WhatsApp
          </a>
          .
        </p>
      )}

      <p className="lead-form__note">
        Мы ответим, уточним детали и пришлём расчёт стоимости и срока. Работа начинается только после согласования.
        Отправляя форму, вы соглашаетесь на обработку контактных данных для ответа на заявку.
      </p>
    </form>
  );
}
