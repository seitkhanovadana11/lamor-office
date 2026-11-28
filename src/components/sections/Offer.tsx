import { SplitWords } from "@/components/ui/SplitWords";
import { LeadForm } from "@/components/offer/LeadForm";

const facts = [
  {
    t: "Какие материалы отправить",
    items: ["Планировку с размерами", "Референсы и концепцию", "Согласованные с клиентом материалы и мебель", "Пожелания по ракурсам"],
  },
  {
    t: "Что согласуем до старта",
    items: ["Объём работ", "Стоимость", "Срок", "Формат и состав результата"],
  },
  {
    t: "Как получить расчёт",
    items: ["Отправьте заявку через форму или WhatsApp", "Мы изучим материалы и уточним детали", "Пришлём стоимость и срок до начала работы"],
  },
  {
    t: "Что будет результатом",
    items: ["Визуализации выбранной комнаты по согласованным ракурсам", "Материалы, готовые для презентации вашему клиенту"],
  },
];

export function Offer({ uploadsEnabled, maxMb }: { uploadsEnabled: boolean; maxMb: number }) {
  return (
    <section className="section section--dark offer" id="request" aria-labelledby="offer-title">
      <div className="wrap">
        <div className="sec-head__index label label--soft" style={{ marginBottom: 48 }} data-fade>
          <span>(07) — Предложение</span>
          <span>Первый шаг</span>
        </div>
        <div className="offer__head">
          <h2 id="offer-title" className="display offer__title" data-split>
            <SplitWords parts={["Начните\n", { it: "с одной комнаты." }]} />
          </h2>
          <div className="offer__text">
            <p data-fade>Необязательно сразу передавать весь проект.</p>
            <p data-fade>
              Выберите одну комнату из текущего объекта. Пришлите планировку, референсы и материалы, которые уже
              согласованы с клиентом.
            </p>
            <p data-fade>Мы оценим задачу, согласуем стоимость и срок, а затем покажем результат нашей работы.</p>
            <p data-fade>
              Если вам подойдёт качество и взаимодействие, сможем продолжить сотрудничество на остальных помещениях
              или подключить рабочую документацию.
            </p>
          </div>
        </div>

        <div className="offer__body">
          <div className="offer-facts">
            {facts.map((f, i) => (
              <div className="offer-fact" key={f.t} data-fade>
                <span className="label label--soft">0{i + 1}</span>
                <div>
                  <h3>{f.t}</h3>
                  <ul>
                    {f.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <LeadForm uploadsEnabled={uploadsEnabled} maxMb={maxMb} />
        </div>
      </div>
    </section>
  );
}
