import React, { useState, useEffect, ChangeEvent } from "react";

// =============================================
// КӨМЕКШІ КАРТОЧКАЛАР (CARD)
// =============================================

const Card: React.FC<{ title: string; children: React.ReactNode; icon?: string }> = ({
  title,
  children,
  icon,
}) => (
  <div
    style={{
      padding: 16,
      borderRadius: 16,
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {icon && (
        <span style={{ fontSize: 20 }} aria-hidden="true">
          {icon}
        </span>
      )}
      <h3 style={{ margin: 0, fontSize: 16 }}>{title}</h3>
    </div>
    <div style={{ fontSize: 14, lineHeight: 1.7 }}>{children}</div>
  </div>
);

// =============================================
// ДЕРЕКТЕР: НЕГІЗГІ, КЛАССИКАЛЫҚ ЖӘНЕ ГИБРИДТІ НӘСІЛДЕР
// =============================================

const baseRaces = [
  {
    name: "Еуропеоид",
    desc: "Ашық тері, ашық немесе қоңыр көз, түзу шаш. Еуропа мен Батыс Азияда таралған.",
    img: "/images/europeoid.png",
  },
  {
    name: "Моңғолоид",
    desc: "Сарғыш тері, жалпақ бет, аздап қиғаш көз. Солтүстік және Шығыс Азияда таралған.",
    img: "/images/mongoloid.png",
  },
  {
    name: "Африкалық нәсіл",
    desc: "Қара тері, бұйра шаш, қою көз. Африка құрлығында таралған.",
    img: "/images/african.png",
  },
  {
    name: "Американоид",
    desc: "Қоңыр тері, кеңдеу мұрын, қою көз. Америка құрлығында таралған.",
    img: "/images/americanoid.png",
  },
  {
    name: "Австралоид",
    desc: "Қара-қоңыр тері, толқынды немесе бұйра шаш. Австралия мен Океанияда таралған.",
    img: "/images/australoid.png",
  },
];

const classicMix = [
  {
    name: "Мулат",
    combo: "Еуропеоид + Африкалық",
    desc: "Қоңырқай тері, қою шаш, көздері қара-қоңыр. Кариб аймағы мен Америкада жиі кездеседі.",
    img: "/images/mulat.png",
  },
  {
    name: "Метис",
    combo: "Еуропеоид + Американоид",
    desc: "Ашық-қоңыр тері, жұмсақ бет пішіні. Латын Америкасында кең таралған.",
    img: "/images/metis.png",
  },
  {
    name: "Самбо",
    combo: "Африкалық + Американоид",
    desc: "Қара немесе қоңыр тері, бұйра шаш, қою көз. Негізінен Оңтүстік Америкада таралған.",
    img: "/images/sambo.png",
  },
  {
    name: "Еуразиялық тип",
    combo: "Еуропеоид + Моңғолоид",
    desc: "Ашық-қоңыр тері, көздері қою, бет пішіні жұмыр. Қазақстан, Ресей, Түркия аймақтарында жиі кездеседі.",
    img: "/images/eurasian.png",
  },
  {
    name: "Кафузо",
    combo: "Мулат + Метис",
    desc: "Метис пен негроид элементтері араласқан классикалық латынамерикалық тип. Көбіне Бразилияда таралған.",
    img: "/images/cafuzo.png",
  },
];

const hybridRaces = [
  {
    name: "Еуразо-африкалық үштік тип",
    combo: "Еуропеоид + Моңғолоид + Африкалық",
    desc: "Үш негізгі нәсілдің араласуынан қалыптасқан күрделі гибрид. Орташа тері, әртүрлі фенотиптік комбинациялар.",
    img: "/images/euraso_african.png",
  },
  {
    name: "Афро-азиялық",
    combo: "Африкалық + Моңғолоид",
    desc: "Қою тері, жалпақтау бет пішіні және азиялық көз құрылымы. Африка–Азия шекаралық аймақтарында таралған.",
    img: "/images/afro_asian.png",
  },
  {
    name: "Афро-еуразиялық",
    combo: "Африкалық + Еуропеоид + Моңғолоид",
    desc: "Орташа тері, қою көз, жұмсақ бет. ХХ–ХХІ ғғ. мегаполистерде қалыптасқан көпкомпонентті гибрид.",
    img: "/images/afro_eurasian.png",
  },
  {
    name: "Океано-азиялық",
    combo: "Австралоид + Моңғолоид",
    desc: "Қаралау тері, жалпақ бет. Мұхит аймағындағы аралас популяцияларға тән.",
    img: "/images/oceano_asian.png",
  },
  {
    name: "Латино-азиялық",
    combo: "Американоид + Моңғолоид",
    desc: "Латын Америкасы мен Азия халықтарының араласуынан қалыптасқан гибридті тип.",
    img: "/images/latino_asian.png",
  },
  {
    name: "Евро-азиялық жаңа тип",
    combo: "Еуропеоид + Моңғолоид + Американоид",
    desc: "Аралас бет пішіні, орташа тері түсі. Жаһандану дәуіріндегі жаңа көпкомпонентті гибрид.",
    img: "/images/euro_asian_new.png",
  },
  {
    name: "Афро-австралоид",
    combo: "Африкалық + Австралоид",
    desc: "Қою тері, тығыз дене бітімі. Мұхиттық белдеуде кездесетін сирек гибрид.",
    img: "/images/afro_australoid.png",
  },
];

const allRaces = [...baseRaces, ...classicMix, ...hybridRaces];

// Нәсілдердің таралу аймақтары (интерактивті карта үшін)
const raceRegions: Record<string, string> = {
  Еуропеоид: "Еуропа, Батыс Азия, Солтүстік Африка",
  Моңғолоид: "Шығыс және Орталық Азия, Солтүстік Қазақстан",
  "Африкалық нәсіл": "Африка құрлығы",
  Австралоид: "Австралия, Мұхит аралдары",
  Американоид: "Солтүстік және Оңтүстік Америка",
  Мулат: "Африка, Кариб, АҚШ, Бразилия",
  Метис: "Мексика, Перу, Чили, Латын Америкасы",
  Самбо: "Венесуэла, Панама, Колумбия",
  Кафузо: "Бразилия, Амазонка алабы",
  "Еуразиялық тип": "Қазақстан, Ресей, Түркия, Қытайдың бір бөлігі",
  "Еуразо-африкалық үштік тип": "Лондон, Дубай, Нью-Йорк, Париж, Торонто сияқты мегаполистер",
  "Афро-азиялық": "Таяу Шығыс, Қызыл теңіз жағалауы, Үнді мұхиты белдеуі",
  "Афро-еуразиялық": "Батыс Еуропа, Солтүстік Америка, Парсы шығанағы елдері",
  "Латино-азиялық": "Бразилия, Мексика, Перу–Чили, Филиппин–Индонезия",
  "Океано-азиялық": "Австралия–Жаңа Зеландия–Пасифик қалалары",
  "Евро-азиялық жаңа тип": "Еуропа–Орталық/Шығыс Азия дәлізі",
  "Афро-австралоид": "Африка мен Мұхит аралдарының байланыс аймақтары",
};

// =============================================
// ЖАЛПЫ НӘСІЛ КАРТОЧКАСЫ
// =============================================

const RaceNode = ({ race, onClick }: { race: any; onClick: (r: any) => void }) => (
  <div
    onClick={() => onClick(race)}
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      cursor: "pointer",
      padding: 8,
      border: "1px solid #e5e7eb",
      borderRadius: 10,
      background: "#fff",
      width: 180,
      boxShadow: "0 3px 8px rgba(0, 0, 0, 0.05)",
    }}
  >
    <div
      style={{
        width: "100%",
        borderRadius: 8,
        background: "#e5e7eb",
        aspectRatio: "4 / 3",
        marginBottom: 6,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {race.img ? (
        <img
          src={race.img}
          alt={race.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <span style={{ fontSize: 24 }}>🧬</span>
      )}
    </div>
    <b style={{ marginTop: 2, fontSize: 14, textAlign: "center" }}>{race.name}</b>
    {race.combo && (
      <span
        style={{ marginTop: 2, fontSize: 12, color: "#6b7280", textAlign: "center" }}
      >
        Құрамы: {race.combo}
      </span>
    )}
  </div>
);

const InfoPopup = ({ race, onClose }: { race: any; onClose: () => void }) => (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 50,
    }}
  >
    <div style={{ background: "#fff", padding: 20, borderRadius: 10, maxWidth: 420 }}>
      <h3>{race.name}</h3>
      <p>{race.desc}</p>
      {race.combo && (
        <p>
          <b>Құрамы:</b> {race.combo}
        </p>
      )}
      {raceRegions[race.name] && (
        <p>
          <b>Таралу аймағы:</b> {raceRegions[race.name]}
        </p>
      )}
      <button
        onClick={onClose}
        style={{
          marginTop: 10,
          padding: "6px 12px",
          borderRadius: 6,
          background: "#2563eb",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Жабу
      </button>
    </div>
  </div>
);

// =============================================
// ИНТЕРАКТИВТІ "КАРТА" — НӘСІЛДЕРДІҢ ТАРАЛУЫ
// =============================================

const RaceGeoMap: React.FC<{ selectedRaceName?: string | null }> = ({
  selectedRaceName,
}) => {
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);

  const zones = [
    {
      id: "europe",
      label: "Еуропа / Батыс Азия",
      left: "37%",
      top: "32%",
      races: ["Еуропеоид", "Евро-азиялық жаңа тип", "Еуразиялық тип"],
      type: "Негізгі + гибридті нәсілдер",
      note:
        "Еуропеоид нәсілінің тарихи отаны. Соңғы ғасырларда миграция арқылы гибридті еуразиялық типтер көбейген.",
    },
    {
      id: "asia",
      label: "Орталық және Шығыс Азия",
      left: "60%",
      top: "32%",
      races: [
        "Моңғолоид",
        "Еуразиялық тип",
        "Еуразо-африкалық үштік тип",
        "Афро-азиялық",
        "Океано-азиялық",
        "Латино-азиялық",
        "Евро-азиялық жаңа тип",
      ],
      type: "Негізгі + классикалық + гибридті",
      note:
        "Моңғолоид нәсілінің негізгі аймағы. Жібек жолы, империялар және қазіргі жаһандану нәтижесінде аралас типтер кең таралған.",
    },
    {
      id: "africa",
      label: "Африка",
      left: "35%",
      top: "55%",
      races: [
        "Африкалық нәсіл",
        "Мулат",
        "Афро-азиялық",
        "Афро-австралоид",
        "Афро-еуразиялық",
        "Еуразо-африкалық үштік тип",
      ],
      type: "Негізгі + классикалық + гибридті",
      note:
        "Африкалық нәсілдің ежелгі отаны. Құл саудасы, колония және қазіргі миграция нәтижесінде мулат, афро-азиялық, афро-австралоид, афро-еуразиялық гибридтер кеңінен таралған.",
    },
    {
      id: "americas",
      label: "Солтүстік және Оңтүстік Америка",
      left: "15%",
      top: "40%",
      races: [
        "Американоид",
        "Метис",
        "Мулат",
        "Самбо",
        "Кафузо",
        "Латино-азиялық",
        "Афро-еуразиялық",
        "Еуразо-африкалық үштік тип",
      ],
      type: "Негізгі + классикалық + гибридті",
      note:
        "Американоид байырғы халықтары, еуропалық колония, африкалық құлдар негізінде метис, мулат, самбо, кафузо және көптеген гибридті нәсілдер қалыптасты.",
    },
    {
      id: "oceania",
      label: "Австралия және Мұхит аралдары",
      left: "78%",
      top: "65%",
      races: ["Австралоид", "Океано-азиялық", "Афро-австралоид"],
      type: "Негізгі + гибридті",
      note:
        "Австралоид нәсілі мен Азия және Африкадан келген мигранттардың араласуынан океано-азиялық және афро-австралоид типтері пайда болды.",
    },
    {
      id: "kazakhstan",
      label: "Қазақстан және Еуразия даласы",
      left: "52%",
      top: "30%",
      races: ["Еуразиялық тип", "Еуропеоид", "Моңғолоид", "Еуразо-африкалық үштік тип"],
      type: "Еуразиялық аралас кеңістік",
      note:
        "Қазақстан – еуропеоид пен моңғолоид нәсілдерінің тарихи қиылысқан аймағы. Қазақ халқы – еуразиялық аралас типтің жарқын мысалы.",
    },
  ];

  const isRaceInZone = (zoneId: string) => {
    if (!selectedRaceName) return false;
    const zone = zones.find((z) => z.id === zoneId);
    if (!zone) return false;
    return zone.races.includes(selectedRaceName);
  };

  useEffect(() => {
    if (!selectedRaceName) {
      setActiveZoneId(null);
      return;
    }
    const firstZone = zones.find((z) => z.races.includes(selectedRaceName));
    if (firstZone) setActiveZoneId(firstZone.id);
  }, [selectedRaceName]);

  const activeZone = zones.find((z) => z.id === activeZoneId) || null;

  return (
    <section style={{ marginTop: 40, marginBottom: 40 }}>
      <h2 style={{ textAlign: "center", marginBottom: 8 }}>
        Нәсілдердің географиялық таралуының интерактивті картасы
      </h2>
      <p
        style={{
          textAlign: "center",
          fontSize: 13,
          color: "#6b7280",
          maxWidth: 720,
          margin: "0 auto 16px",
        }}
      >
        Бұл схема – нәсілдер мен гибридті нәсілдердің негізгі таралу аймақтарын
        көрсететін шартты карта. Нәсіл карточкасын немесе аймақтың өзін басқан
        кезде, сол нәсіл жиі кездесетін өңірлер ерекшеленіп көрінеді.
      </p>

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 900,
          margin: "0 auto",
          aspectRatio: "16 / 9",
          borderRadius: 20,
          padding: 16,
          background:
            "radial-gradient(circle at top, #e0f2fe, #bfdbfe 45%, #93c5fd 85%)",
          boxShadow: "0 8px 20px rgba(15,23,42,0.12)",
          overflow: "hidden",
        }}
      >
        {/* Шартты континенттік силуэттер */}
        <div
          style={{
            position: "absolute",
            left: "12%",
            top: "30%",
            width: "20%",
            height: "32%",
            background: "rgba(15,118,110,0.18)",
            borderRadius: "40% 50% 45% 35%",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "38%",
            top: "28%",
            width: "20%",
            height: "35%",
            background: "rgba(30,64,175,0.18)",
            borderRadius: "45% 35% 50% 40%",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "60%",
            top: "30%",
            width: "24%",
            height: "38%",
            background: "rgba(37,99,235,0.16)",
            borderRadius: "55% 40% 45% 40%",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "32%",
            top: "55%",
            width: "20%",
            height: "28%",
            background: "rgba(22,163,74,0.18)",
            borderRadius: "40% 50% 45% 35%",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "72%",
            top: "62%",
            width: "18%",
            height: "24%",
            background: "rgba(234,179,8,0.18)",
            borderRadius: "45% 45% 50% 35%",
          }}
        />

        {zones.map((z) => {
          const highlighted = isRaceInZone(z.id);
          return (
            <button
              key={z.id}
              onClick={() => setActiveZoneId(z.id)}
              style={{
                position: "absolute",
                left: z.left,
                top: z.top,
                transform: "translate(-50%, -50%)",
                padding: "6px 10px",
                borderRadius: 999,
                border: highlighted
                  ? "2px solid #f97316"
                  : activeZoneId === z.id
                  ? "2px solid rgba(15,23,42,0.9)"
                  : "1px solid rgba(15,23,42,0.4)",
                background: highlighted
                  ? "linear-gradient(to right, #f97316, #ea580c)"
                  : activeZoneId === z.id
                  ? "rgba(15,23,42,0.9)"
                  : "rgba(15,23,42,0.75)",
                color: "#ffffff",
                fontSize: 11,
                whiteSpace: "nowrap",
                cursor: "pointer",
                boxShadow: highlighted
                  ? "0 0 0 6px rgba(249,115,22,0.35)"
                  : "0 3px 8px rgba(15,23,42,0.25)",
              }}
            >
              {z.label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 18,
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)",
          gap: 16,
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            padding: 14,
            borderRadius: 14,
            background: "#ffffff",
            border: "1px solid #e5e7eb",
          }}
        >
          {activeZone ? (
            <>
              <h3 style={{ fontSize: 16, marginBottom: 4 }}>🌍 {activeZone.label}</h3>
              <p
                style={{
                  fontSize: 13,
                  color: "#6b7280",
                  marginTop: 0,
                  marginBottom: 6,
                }}
              >
                {activeZone.type}
              </p>
              <p style={{ fontSize: 14, marginBottom: 6 }}>
                <b>Жиі кездесетін нәсілдер:</b>
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  fontSize: 13,
                  lineHeight: 1.7,
                }}
              >
                {activeZone.races.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p
                style={{
                  fontSize: 13,
                  marginTop: 8,
                  lineHeight: 1.7,
                  color: "#4b5563",
                }}
              >
                {activeZone.note}
              </p>
            </>
          ) : (
            <p style={{ fontSize: 14, color: "#6b7280" }}>
              Картаның кез келген аймағын басып, сол өңірде қандай негізгі,
              классикалық аралас және гибридті нәсілдер жиі кездесетінін көре
              аласыз. Сонымен қатар жоғарыдағы нәсіл карточкасын таңдағанда, сол
              нәсіл таралған аймақтар картада ерекше түспен белгіленеді.
            </p>
          )}
        </div>

        <div
          style={{
            padding: 14,
            borderRadius: 14,
            background: "#f9fafb",
            border: "1px solid #e5e7eb",
            fontSize: 13,
            lineHeight: 1.7,
          }}
        >
          <b>Түсіндірме:</b>
          <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
            <li>Түсті силуэттер – шартты континенттер.</li>
            <li>
              Дөңгелек батырмалар – нәсілдер шоғырланған негізгі аймақтар
              (таралым кестесіне сүйеніп орналастырылған).
            </li>
            <li>
              Бұл карта – оқу мақсатындағы модель. Нақты шекаралар емес,
              негізгі географиялық аймақтар көрсетілген.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

// =============================================
// ХРОНОЛОГИЯЛЫҚ ЛЕНТА
// =============================================

const Chronology: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <div
      style={{
        textAlign: "center",
        fontSize: 13,
        color: "#6b7280",
        marginBottom: 8,
      }}
    >
      ⟷ Нәсілдердің эволюциясы мен араласу тарихын көру үшін лентаны солға/оңға
      жылжытыңыз
    </div>
    <div
      style={{
        display: "flex",
        overflowX: "auto",
        gap: 24,
        padding: "12px 4px 16px",
        scrollBehavior: "smooth",
      }}
    >
      {[
        {
          period: "1-кезең",
          year: "Б.з.д. 70–50 мың ж. бастап",
          title: "Ежелгі дәуірдегі нәсілдік айырмашылықтардың қалыптасуы",
          text:
            "Адамзат Африкадан тарағанда алғашқы нәсілдік айырмашылықтар пайда болды. Климатқа бейімделу және миграциялар популяциялар арасында генетикалық алмасуды күшейтті.",
        },
        {
          period: "2-кезең",
          year: "Б.з.д. III–I ғғ.",
          title: "Ежелгі өркениеттер дәуірі",
          text:
            "Жерорта теңізі, Мысыр–Нубия және Жібек жолы халықтарды біріктірді. Сауда мен мәдени алмасу нәтижесінде еуропеоид, семиттік және моңғолоид белгілер араласты.",
        },
        {
          period: "3-кезең",
          year: "VII–XV ғғ.",
          title: "Орта ғасырлар: империялар мен көші-қон",
          text:
            "Араб халифаты, Моңғол империясы және Осман кезеңі халықтарды жаппай араластырды. Осы дәуірде қазіргі еуразиялық тип кеңінен қалыптасты.",
        },
        {
          period: "4-кезең",
          year: "XV–XVIII ғғ.",
          title: "Ұлы географиялық ашылулар",
          text:
            "Латын Америкасында метис, мулат, самбо, кафузо сияқты аралас нәсілдер қалыптасты. Африкалықтардың мәжбүрлі көші-қоны Американың нәсілдік картасын өзгертті.",
        },
        {
          period: "5-кезең",
          year: "XX–XXI ғғ.",
          title: "Жаңа заман және жаһандану",
          text:
            "Жаһандану, урбанизация және халықаралық мобильдік нәсілдік араласуды рекордтық деңгейге жеткізді. Көптеген елдер көпэтносты қоғамға айналды.",
        },
      ].map((item, index) => (
        <div
          key={index}
          style={{
            minWidth: 260,
            maxWidth: 320,
            padding: 14,
            borderRadius: 14,
            background: "#ffffff",
            border: "1px solid #e5e7eb",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: 0.5,
              color: "#6b7280",
            }}
          >
            {item.period}
          </div>
          <div
            style={{
              fontWeight: "bold",
              fontSize: 15,
              marginTop: 2,
              color: "#1e3a8a",
            }}
          >
            {item.year}
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              marginBottom: 2,
            }}
          >
            {item.title}
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.6 }}>{item.text}</div>
        </div>
      ))}
    </div>
  </div>
);

// =============================================
// БЕТ 2: НӘСІЛДЕР КЛАССИФИКАЦИЯСЫ
// =============================================

function Classification() {
  const [selectedRace, setSelectedRace] = useState<any | null>(null);
  const [selectedRaceForMap, setSelectedRaceForMap] = useState<string | null>(
    null
  );

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: 24,
        fontFamily: "ui-sans-serif, system-ui",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: 30 }}>
        <h1 style={{ fontSize: 30, fontWeight: 900 }}>
          НӘСІЛДЕРДІҢ КЛАССИФИКАЦИЯСЫ
        </h1>
      </header>

      <section style={{ textAlign: "center", marginBottom: 40 }}>
        <h2>Негізгі нәсілдер</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            justifyContent: "center",
          }}
        >
          {baseRaces.map((r, i) => (
            <RaceNode
              key={i}
              race={r}
              onClick={(race) => {
                setSelectedRace(race);
                setSelectedRaceForMap(race.name);
              }}
            />
          ))}
        </div>
      </section>

      <section style={{ textAlign: "center", marginBottom: 40 }}>
        <h2>Классикалық аралас нәсілдер</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            justifyContent: "center",
          }}
        >
          {classicMix.map((r, i) => (
            <RaceNode
              key={i}
              race={r}
              onClick={(race) => {
                setSelectedRace(race);
                setSelectedRaceForMap(race.name);
              }}
            />
          ))}
        </div>
      </section>

      <section style={{ textAlign: "center", marginBottom: 40 }}>
        <h2>Гибридті нәсілдер</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            justifyContent: "center",
          }}
        >
          {hybridRaces.map((r, i) => (
            <RaceNode
              key={i}
              race={r}
              onClick={(race) => {
                setSelectedRace(race);
                setSelectedRaceForMap(race.name);
              }}
            />
          ))}
        </div>
      </section>

      <RaceGeoMap selectedRaceName={selectedRaceForMap} />

      <section>
        <h2 style={{ textAlign: "center" }}>
          Нәсілдердің қалыптасуы мен дамуы (хронологиялық кесте)
        </h2>
        <Chronology />
      </section>

      {selectedRace && (
        <InfoPopup race={selectedRace} onClose={() => setSelectedRace(null)} />
      )}

      <footer
        style={{
          marginTop: 30,
          paddingTop: 16,
          borderTop: "1px solid #e5e7eb",
          color: "#6b7280",
          fontSize: 12,
          textAlign: "center",
        }}
      >
        © 2025 — «Нәсілдер» білімдік платформасы
      </footer>
    </main>
  );
}

// =============================================
// БЕТ 1: БАСТЫ БЕТ
// =============================================

function Home() {
  const [openLawIndex, setOpenLawIndex] = useState<number | null>(0);

  const laws = [
    {
      title: "ҚР Конституциясы, 14-бап",
      text:
        "Барлық азаматтар нәсіліне, ұлтына, тіліне, дініне, нанымына, шығу тегіне қарамастан заң алдында тең.",
    },
    {
      title: "ҚР Қылмыстық кодексі, 174-бап",
      text:
        "Әлеуметтік, ұлттық, рулық, нәсілдік, тектік-топтық немесе діни алауыздықты қоздырғаны үшін қылмыстық жауапкершілік қарастырылған.",
    },
    {
      title: "Адам құқықтарының жалпыға бірдей декларациясы (БҰҰ, 1948), 1-бап",
      text:
        "Барлық адамдар қадір-қасиеті мен құқықтары тең әрі еркін болып туады.",
    },
    {
      title:
        "Нәсілдік кемсітушілікті жою туралы халықаралық конвенция (1965)",
      text:
        "Нәсілдік кемсітушілікке жол бермеу және оны заңмен жазалау мемлекеттер үшін халықаралық міндет болып саналады.",
    },
    {
      title: "ЮНЕСКО құжаттары",
      text:
        "ЮНЕСКО барлық халықтардың мәдени және этникалық әртүрлілігін адамзаттың ортақ байлығы деп таниды.",
    },
  ];

  const funFacts = [
    "Барлық адамдардың генетикалық айырмашылығы шамамен 0,1% ғана.",
    "Қазіргі ғылымда таза нәсіл деген ұғым жоқ: барлық популяциялар тарихта белгілі деңгейде араласқан.",
    "Бразилияда халықтың үштен бірінен астамы аралас нәсілді (мулат, метис, самбо және т.б.).",
    "Қазақстан – 130-дан астам этностың мекені, бірақ генетикалық тұрғыда олардың көпшілігінде ортақ ежелгі тамырлар бар.",
    "Зерттеушілер XXI ғасырдың соңында адамзаттың басым бөлігі орташа еуразиялық гибридті типке жақындайды деп болжайды.",
  ];

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: 24,
        fontFamily: "ui-sans-serif, system-ui",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>
          НӘСІЛДЕР
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "#4b5563",
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          Бұл платформада нәсіл ұғымы, аралас нәсілдердің қалыптасуы, құқықтық
          нормалар және этномәдени қауіпсіздік мәселелері ғылыми көзқараспен
          түсіндіріледі.
        </p>
      </header>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
          gap: 20,
          marginBottom: 28,
        }}
      >
        <Card title="Нәсіл деген не?" icon="🧬">
          <p style={{ fontSize: 14, lineHeight: 1.7 }}>
            Нәсіл – адамның сыртқы фенотиптік белгілеріне (тері түсі, шаш, көз,
            бет пішіні) байланысты тарихи қалыптасқан үлкен топтары. Қазіргі
            генетика тұрғысынан бұл айырмашылықтар өте шағын, ал барлық
            адамдардың геномының негізі ортақ.
          </p>
          <p style={{ fontSize: 14, lineHeight: 1.7 }}>
            Ғалымдар нәсілді биологиялық басымдық немесе кемшілік деп емес,
            тарихи-географиялық ерекшеліктердің нәтижесі ретінде қарастырады.
          </p>
        </Card>

        <Card title="Гибридті нәсіл деген не?" icon="🧪">
          <p style={{ fontSize: 14, lineHeight: 1.7 }}>
            Гибридті нәсіл – екі немесе одан көп нәсілдік топтардың ұзақ
            уақыттық араласуынан пайда болған аралас фенотиптік тип. Мысалы,
            мулат, метис, еуразиялық, афро-азиялық, афро-еуразиялық және т.б.
          </p>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: "#6b7280" }}>
            Бұл құбылыс – жаһандану, көші-қон, отаршылдық, халықаралық некелер
            сияқты тарихи процестердің нәтижесі.
          </p>
        </Card>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 20, marginBottom: 10 }}>Нәсілге қатысты құқықтық нормалар</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 12,
          }}
        >
          {laws.map((law, index) => (
            <button
              key={law.title}
              onClick={() => setOpenLawIndex(openLawIndex === index ? null : index)}
              style={{
                textAlign: "left",
                borderRadius: 12,
                border: "1px solid #e5e7eb",
                padding: 12,
                background:
                  openLawIndex === index ? "#eef2ff" : "#ffffff",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 600 }}>{law.title}</span>
                <span>{openLawIndex === index ? "−" : "+"}</span>
              </div>
              {openLawIndex === index && (
                <p
                  style={{
                    marginTop: 8,
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: "#4b5563",
                  }}
                >
                  {law.text}
                </p>
              )}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: 20, marginBottom: 10 }}>Қызықты деректер</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          {funFacts.map((fact, i) => (
            <div
              key={i}
              style={{
                padding: "8px 10px",
                borderRadius: 999,
                background: "#f3f4ff",
                border: "1px solid #e5e7eb",
                fontSize: 12,
              }}
            >
              {fact}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

// =============================================
// БЕТ 3: ГЕНЕРАЦИЯ (ФЕНОТИП ЖӘНЕ АРАЛАС НӘСІЛ)
// =============================================

function Generator() {
  // 1-генерация: фенотиптік сипаттама
  const [hairType, setHairType] = useState("түзу");
  const [hairColor, setHairColor] = useState("қара");
  const [eyeColor, setEyeColor] = useState("қоңыр");
  const [skinColor, setSkinColor] = useState("ақшыл");
  const [noseShape, setNoseShape] = useState("жіңішке");
  const [lipShape, setLipShape] = useState("жұқа");
  const [phenotypeResult, setPhenotypeResult] = useState<string | null>(null);

  // 2-генерация: екі нәсіл қиылысуы
  const [parent1, setParent1] = useState("Еуропеоид");
  const [parent2, setParent2] = useState("Африкалық нәсіл");
  const [mixResult, setMixResult] = useState<any | null>(null);

  const mixMap: Record<string, string> = {
    "Еуропеоид+Африкалық нәсіл": "Мулат",
    "Африкалық нәсіл+Еуропеоид": "Мулат",
    "Еуропеоид+Американоид": "Метис",
    "Американоид+Еуропеоид": "Метис",
    "Африкалық нәсіл+Американоид": "Самбо",
    "Американоид+Африкалық нәсіл": "Самбо",
    "Еуропеоид+Моңғолоид": "Еуразиялық тип",
    "Моңғолоид+Еуропеоид": "Еуразиялық тип",
    "Африкалық нәсіл+Австралоид": "Афро-австралоид",
    "Австралоид+Африкалық нәсіл": "Афро-австралоид",
    "Австралоид+Моңғолоид": "Океано-азиялық",
    "Моңғолоид+Австралоид": "Океано-азиялық",
  };

  const handlePhenotypeGenerate = () => {
    let guess = "Әртүрлі нәсілдерге тән аралас фенотип";

    if (
      skinColor === "қара" &&
      hairType === "бұйра" &&
      (eyeColor === "қоңыр" || eyeColor === "қара")
    ) {
      guess = "Африкалық нәсілге жақын фенотип";
    } else if (
      skinColor === "ақшыл" &&
      (hairColor === "сары" || hairColor === "қоңыр") &&
      (eyeColor === "көк" || eyeColor === "жасыл" || eyeColor === "қызыл-қоңыр")
    ) {
      guess = "Еуропеоид типке жақын фенотип";
    } else if (
      (skinColor === "ақшыл" || skinColor === "қоңыр") &&
      hairType === "түзу" &&
      (eyeColor === "қоңыр" || eyeColor === "қара")
    ) {
      guess = "Моңғолоид немесе еуразиялық типке жақын фенотип";
    }

    const text = `Сіздің таңдауыңызға сәйкес: тері түсі — ${skinColor}, шаш түрі — ${hairType}, шаш түсі — ${hairColor}, көз түсі — ${eyeColor}, мұрын — ${noseShape}, ерін — ${lipShape}. \n\nЫқтимал нәсілдік жақындық: ${guess}. Бұл тек оқу мақсатындағы модель, нақты ғылыми диагноз емес.`;

    setPhenotypeResult(text);
  };

  const handleMixGenerate = () => {
    const key = `${parent1}+${parent2}`;
    const hybridName = mixMap[key];
    if (hybridName) {
      const found = allRaces.find((r) => r.name === hybridName);
      setMixResult(found || { name: hybridName, desc: "Классикалық аралас нәсіл типі." });
    } else {
      setMixResult({
        name: "Гибридті аралас тип",
        desc:
          "Бұл комбинация үшін нақты классикалық атау жоқ. Дегенмен ол фенотиптік тұрғыда гибридті нәсілге жатады.",
      });
    }
  };

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: 24,
        fontFamily: "ui-sans-serif, system-ui",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>
          ГЕНЕРАЦИЯ: ФЕНОТИП ЖӘНЕ АРАЛАС НӘСІЛДЕР
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "#4b5563",
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          Бұл бетте оқу мақсатында өз фенотипіңізді сипаттап, шамамен қай
          нәсілдік типке жақын екенін көре аласыз және екі нәсіл қиылысқанда
          қандай аралас тип шығуы мүмкін екенін модельдейсіз.
        </p>
      </header>

      {/* 1-БӨЛІК: Фенотиптік генерация */}
      <section
        style={{
          marginBottom: 28,
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
          gap: 20,
        }}
      >
        <div>
          <h2 style={{ fontSize: 18, marginBottom: 10 }}>1-генерация: фенотиптік сипаттама</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 10,
              fontSize: 13,
            }}
          >
            <div>
              <label>Шаш түрі</label>
              <select
                value={hairType}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setHairType(e.target.value)
                }
                style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
              >
                <option value="түзу">Түзу</option>
                <option value="толқынды">Толқынды</option>
                <option value="бұйра">Бұйра</option>
              </select>
            </div>

            <div>
              <label>Шаш түсі</label>
              <select
                value={hairColor}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setHairColor(e.target.value)
                }
                style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
              >
                <option value="қара">Қара</option>
                <option value="қоңыр">Қоңыр</option>
                <option value="сары">Сары</option>
                <option value="қызыл">Қызыл</option>
              </select>
            </div>

            <div>
              <label>Көз түсі</label>
              <select
                value={eyeColor}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setEyeColor(e.target.value)
                }
                style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
              >
                <option value="қоңыр">Қоңыр</option>
                <option value="қара">Қара</option>
                <option value="көк">Көк</option>
                <option value="жасыл">Жасыл</option>
                <option value="қызыл-қоңыр">Қызыл-қоңыр</option>
              </select>
            </div>

            <div>
              <label>Тері түсі</label>
              <select
                value={skinColor}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setSkinColor(e.target.value)
                }
                style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
              >
                <option value="ақшыл">Ақшыл</option>
                <option value="қоңыр">Қоңыр</option>
                <option value="қара">Қара</option>
              </select>
            </div>

            <div>
              <label>Мұрын пішіні</label>
              <select
                value={noseShape}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setNoseShape(e.target.value)
                }
                style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
              >
                <option value="жіңішке">Жіңішке</option>
                <option value="орташа">Орташа</option>
                <option value="кең">Кең</option>
              </select>
            </div>

            <div>
              <label>Ерін пішіні</label>
              <select
                value={lipShape}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setLipShape(e.target.value)
                }
                style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
              >
                <option value="жұқа">Жұқа</option>
                <option value="орташа">Орташа</option>
                <option value="қалың">Қалың</option>
              </select>
            </div>
          </div>

          <button
            onClick={handlePhenotypeGenerate}
            style={{
              marginTop: 14,
              padding: "8px 14px",
              borderRadius: 999,
              border: "none",
              background: "#2563eb",
              color: "white",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Фенотипті сипаттау
          </button>

          {phenotypeResult && (
            <div
              style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 12,
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                whiteSpace: "pre-line",
                fontSize: 13,
              }}
            >
              {phenotypeResult}
            </div>
          )}
        </div>

        <div>
          <Card title="Ескерту" icon="ℹ️">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Бұл генератор – тек оқу құралы. Ол нақты медициналық немесе
              генетикалық қорытынды бермейді. Нәсіл – адамның құқығы мен
              қадір-қасиетіне әсер етпеуі тиіс, ал фенотип тек сыртқы белгі
              екенін естен шығармаған жөн.
            </p>
          </Card>
        </div>
      </section>

      {/* 2-БӨЛІК: Аралас нәсіл генераторы */}
      <section>
        <h2 style={{ fontSize: 18, marginBottom: 10 }}>2-генерация: екі нәсілдің қиылысуы</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 10,
                fontSize: 13,
              }}
            >
              <div>
                <label>1-ата-нәсіл</label>
                <select
                  value={parent1}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    setParent1(e.target.value)
                  }
                  style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
                >
                  {baseRaces.map((r) => (
                    <option key={r.name} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>2-ата-нәсіл</label>
                <select
                  value={parent2}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    setParent2(e.target.value)
                  }
                  style={{ width: "100%", marginTop: 4, padding: 6, borderRadius: 8 }}
                >
                  {baseRaces.map((r) => (
                    <option key={r.name} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleMixGenerate}
              style={{
                marginTop: 14,
                padding: "8px 14px",
                borderRadius: 999,
                border: "none",
                background: "#0f766e",
                color: "white",
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Аралас нәсілді көру
            </button>

            {mixResult && (
              <div
                style={{
                  marginTop: 12,
                  padding: 12,
                  borderRadius: 12,
                  background: "#ecfeff",
                  border: "1px solid #a5f3fc",
                  fontSize: 13,
                }}
              >
                <b>{mixResult.name}</b>
                <p style={{ marginTop: 4 }}>{mixResult.desc}</p>
                {raceRegions[mixResult.name] && (
                  <p style={{ fontSize: 12, color: "#4b5563" }}>
                    Таралу аймағы: {raceRegions[mixResult.name]}
                  </p>
                )}
              </div>
            )}
          </div>

          <div>
            <Card title="Классикалық аралас нәсілдер үлгілері" icon="👨‍👩‍👧">
              <ul style={{ fontSize: 13, lineHeight: 1.7, paddingLeft: 18 }}>
                <li>Еуропеоид + Африкалық нәсіл → мулат</li>
                <li>Еуропеоид + Американоид → метис</li>
                <li>Африкалық нәсіл + Американоид → самбо</li>
                <li>Еуропеоид + Моңғолоид → еуразиялық тип</li>
                <li>Австралоид + Моңғолоид → океано-азиялық гибрид</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}

// =============================================
// БЕТ 4: ҚАУІП-ҚАТЕР
// =============================================

function Risk() {
  const worldData = [
    { label: "1970", value: 3 },
    { label: "1990", value: 5 },
    { label: "2010", value: 9 },
    { label: "2020", value: 15 },
  ];

  const kzData = [
    { label: "1999", value: 4 },
    { label: "2009", value: 6 },
    { label: "2019", value: 8 },
    { label: "2023", value: 10 },
  ];

  const [livePercent, setLivePercent] = useState(14);

  useEffect(() => {
    const id = setInterval(() => {
      setLivePercent((p) => {
        const next = p + (Math.random() * 2 - 1);
        const clamped = Math.min(20, Math.max(10, Number(next.toFixed(1))));
        return clamped;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, textAlign: "center" }}>
        Нәсілдердің араласуы: қауіп-қатер және сын-қатерлер
      </h1>
      <p
        style={{
          textAlign: "center",
          color: "#4b5563",
          maxWidth: 760,
          margin: "8px auto 24px",
          fontSize: 14,
        }}
      >
        Бұл бетте нәсілдік араласуға байланысты әлеуметтік, мәдени және
        ақпараттық қауіп-қатерлер көрсетіледі. Мақсат – қорқыныш тудыру емес,
        керісінше мифтерді ғылыми деректермен жоққа шығарып, ұлттық
        құндылықтарды қалай қорғауға болатынын көрсету.
      </p>

      {/* 1-блок: статистикалық шолу және графиктер */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.1fr)",
          gap: 20,
          marginBottom: 28,
        }}
      >
        <Card title="Әлемдегі аралас некелер динамикасы" icon="📈">
          <p style={{ fontSize: 13, marginBottom: 8 }}>
            Бұл диаграммада соңғы онжылдықтардағы аралас некелер үлесінің
            өсуі шартты түрде көрсетілген. Бірқатар елдерде (АҚШ, Бразилия,
            Канада, Франция) аралас некелердің үлесі <b>бірнеше есе</b> артқан.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 16,
              height: 160,
              paddingTop: 8,
            }}
          >
            {worldData.map((item) => (
              <div key={item.label} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 11, marginBottom: 4 }}>{item.label}</div>
                <div
                  style={{
                    height: item.value * 8,
                    background: "#4f46e5",
                    borderRadius: 8,
                    transition: "height 0.3s ease",
                  }}
                />
                <div style={{ fontSize: 11, marginTop: 4 }}>{item.value}%</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "#6b7280", marginTop: 6 }}>
            Деректер оқу мақсатында жинақталған, нақты елдік статистиканы
            ресми демографиялық есептерден қарау ұсынылады.
          </p>
        </Card>

        <Card
          title="Қазақстандағы аралас некелер үлгілік динамикасы"
          icon="🇰🇿"
        >
          <p style={{ fontSize: 13, marginBottom: 8 }}>
            Қазақстан – көпэтносты ел. Соңғы жылдары этносаралық некелер
            үлесінің біртіндеп өскені байқалады. Диаграмма бұл үрдісті
            үлгілік түрде көрсетеді.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 16,
              height: 160,
              paddingTop: 8,
            }}
          >
            {kzData.map((item) => (
              <div key={item.label} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 11, marginBottom: 4 }}>{item.label}</div>
                <div
                  style={{
                    height: item.value * 8,
                    background: "#10b981",
                    borderRadius: 8,
                    transition: "height 0.3s ease",
                  }}
                />
                <div style={{ fontSize: 11, marginTop: 4 }}>{item.value}%</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "#6b7280", marginTop: 6 }}>
            Мұндағы пайыздар – визуалды модель. Шынайы статистика жыл сайынғы
            халық санағы мен АХАЖ деректеріне негізделеді.
          </p>

          <div
            style={{
              marginTop: 10,
              padding: 8,
              borderRadius: 10,
              background: "#ecfdf5",
              border: "1px solid #bbf7d0",
              fontSize: 12,
            }}
          >
            <b>Онлайн индикатор (симуляция):</b> дәл қазір шартты түрде аралас
            некелер үлесі шамамен <b>{livePercent}%</b> деп көрсетілді. Бұл тек
            визуалды «realtime» мысал.
          </div>
        </Card>
      </section>

      {/* 2-блок: Тіл, мәдениет, ассимиляция */}
      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>
          Ұлттық болмысқа қатысты негізгі қауіп-қатерлер
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 16,
          }}
        >
          <Card
            title="1) Тілдің әлсіреуі — ұлт үшін ең үлкен қауіп"
            icon="🗣️"
          >
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>
              Тіл қолданушылар саны азайса, балалар ана тілінде сөйлемесе,
              қалалық ортада тіл нормалары бұзылса, онда ұлт өзінің мәдени
              кодын жоғалту қаупіне тап болады. БҰҰ мен ЮНЕСКО деректері тіл
              жоғалған жағдайда ұлттың мәдени жалғасы да үзіліп қалуы мүмкін
              екенін көрсетеді.
            </p>
          </Card>

          <Card title="2) Мәдени құндылықтардың әлсіреуі" icon="🎭">
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>
              Дәстүрдің ұмытылуы, рухани құндылықтардың әлсіреуі, ұлттық
              мерекелер мен салт-дәстүрдің келесі ұрпаққа жеткізілмеуі –
              ұлттық бірегейлікке тікелей қауіп. Нәсілдік араласу емес,
              дәл осы мәдени үзіліс қауіпті болып саналады.
            </p>
          </Card>
        </div>

        <div style={{ marginTop: 16 }}>
          <Card title="3) Жаһандану кезіндегі мәдени ассимиляция" icon="🌍">
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>
              Жаһандану ұлттарға екіжақты әсер етеді: бір жағынан мәдени алмасу
              мен толеранттылықты күшейтсе, екінші жағынан кей жағдайда ұлттық
              киім, тағам, өнер және этикет нормаларының жойылуына алып келуі
              мүмкін. Ассимиляция – ұлттық өзіндік келбеттің жойылуына әкелетін
              қауіп, сондықтан ұлттық мәдени саясат саналы түрде жүргізілуі
              тиіс.
            </p>
          </Card>
        </div>
      </section>

      {/* 3-блок: Жойылып кеткен ұлттар мен тілдер */}
      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 20, marginBottom: 10 }}>
          Жойылып кеткен ұлттар мен тілдер туралы мәліметтер
        </h2>
        <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 8 }}>
          Тарихта көптеген шағын этностар мен тілдер түрлі себептерге
          байланысты жойылып кетті: соғыс, отаршылдық, ассимиляция, тіл
          саясаты. Бұл – қазіргі халықтар үшін маңызды сабақ.
        </p>
        <ul style={{ fontSize: 14, lineHeight: 1.7, paddingLeft: 18 }}>
          <li>
            ЮНЕСКО мәліметінше, әлемдегі тілдердің шамамен жартысына жуығы
            «жойылу қаупіндегі» санатта тұр.
          </li>
          <li>
            Кейбір үнді-еуропалық, австралиялық және америкалық байырғы
            халықтардың тілі тек архивтік жазбаларда ғана сақталған, ал тірі
            тасымалдаушылары қалмаған.
          </li>
          <li>
            Бұл үрдіс нәсілдік араласудан емес, көбіне саяси, экономикалық
            және мәдени қысымнан туындайды.
          </li>
        </ul>
      </section>

      {/* 4-блок: Ғалымдардың зерттеулері */}
      <section>
        <h2 style={{ fontSize: 20, marginBottom: 10 }}>
          Ғалымдардың нәсілдік араласу мен қауіп-қатер туралы тұжырымдары
        </h2>
        <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 10 }}>
          Қазіргі ғылым нәсілдік араласуды биологиялық қауіп емес, негізінен
          әлеуметтік және мәдени басқаруды қажет ететін құбылыс ретінде
          қарастырады.
        </p>
        <div
          style={{
            display: "flex",
            gap: 16,
            overflowX: "auto",
            padding: "8px 4px 4px",
          }}
        >
          <div
            style={{
              minWidth: 260,
              maxWidth: 320,
              borderRadius: 12,
              border: "1px solid #e5e7eb",
              padding: 12,
              background: "#ffffff",
            }}
          >
            <h3 style={{ fontSize: 15, marginBottom: 4 }}>Демографтар</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
              Демографиялық зерттеулер аралас некелердің өсуі көпұлтты
              қоғамда әлеуметтік интеграция деңгейінің артқанын көрсететінін,
              бірақ сонымен бірге шағын этностар үшін тіл мен мәдениетті сақтау
              саясаты күшеюі керек екенін айтады.
            </p>
          </div>

          <div
            style={{
              minWidth: 260,
              maxWidth: 320,
              borderRadius: 12,
              border: "1px solid #e5e7eb",
              padding: 12,
              background: "#ffffff",
            }}
          >
            <h3 style={{ fontSize: 15, marginBottom: 4 }}>
              Генетиктер мен антропологтар
            </h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
              Генетика араласудың биологиялық тұрғыдан зиян емес екенін,
              керісінше генетикалық әртүрлілік көбейетінін көрсетеді. Негізгі
              қауіп – расизм, дискриминация және теңсіздік.
            </p>
          </div>

          <div
            style={{
              minWidth: 260,
              maxWidth: 320,
              borderRadius: 12,
              border: "1px solid #e5e7eb",
              padding: 12,
              background: "#ffffff",
            }}
          >
            <h3 style={{ fontSize: 15, marginBottom: 4 }}>Мәдениеттанушылар</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
              Зерттеулер көрсеткендей, ұлт өзін-өзі сақтап қалуы үшін нәсілдік
              «тазалықты» емес, тілін, мәдениетін, құндылықтарын қорғауға баса
              назар аударуы керек. Цифрлық шежіре, ұлттық білім беру, медиа
              контент – осының бәрі қауіп-қатерді азайтатын құралдар.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

// =============================================
// БЕТ 5: ҚАЗАҚ ШЕЖІРЕСІ
// =============================================

function Genealogy() {
  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: 24,
        fontFamily: "ui-sans-serif, system-ui",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>
          Қазақ шежіресі және нәсілдік бейне
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "#4b5563",
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          Қазақ шежіресі – тек рулық тізім емес, ұлттың өзін-өзі сақтау
          жүйесі, этникалық код және тарихи жад. Бұл бетте қазақ халқының
          нәсілдік қалыптасуы мен шежіренің ұлттық бірегейлікті сақтаудағы
          рөлі көрсетіледі.
        </p>
      </header>

      <section style={{ marginBottom: 28 }}>
        <Card title="Қазақ қай нәсілге жатады?" icon="🧬">
          <p style={{ fontSize: 14, lineHeight: 1.7 }}>
            Антропологиялық және генетикалық зерттеулер қазақ халқын
            <b> еуразиялық аралас типке</b> жатқызады. Қазақ геномында
            шамамен моңғолоид және еуропеоид элементтері араласқан. Бұл –
            ғасырлар бойы Сақ, Ғұн, Үйсін, Қаңлы, Түрік, Қыпшақ, Моңғол
            дәуірлерінің тарихи ықпалының нәтижесі.
          </p>
        </Card>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>
          Қазақтың нәсілдік қалыптасуы: төрт негізгі кезең
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          <Card title="1. Ежелгі негіз: сақ, ғұн, үйсін, қаңлы" icon="🏹">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Б.з.д. 1-мыңжылдықтағы сақтарда еуропеоидтық белгілер басым
              болса, ғұн және үйсін кезеңінде моңғолоид элементтері күшейе
              түсті. Үйсіндердің бас сүйек пішініне жасалған антропологиялық
              зерттеулер аралас еуразиялық типті көрсетеді.
            </p>
          </Card>

          <Card title="2. Түрік дәуірі" icon="🛡️">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Түрік қағанаты, Батыс Түрік қағанаты, Қарахан мемлекеті
              кезеңінде түркі және моңғол тілді тайпалар тоғысты. Қыпшақ
              тайпалар одағы еуропеоид белгілерге жақын болса, найман, керей,
              дулат сияқты тайпаларда моңғолоид элементтері көбірек болған.
              Осы дәуір қазақ рулық-тайпалық жүйесіндегі нәсілдік әртүрліліктің
              негізін қалады.
            </p>
          </Card>

          <Card title="3. Моңғол шапқыншылығы" icon="🐎">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              XIII ғасырдағы Шыңғыс хан жорықтарынан кейін найман, керей,
              жалайыр, қоңырат және басқа да тайпалар қазақ этногенезінің
              өзегіне айналды. Бұл кезең моңғолоид морфотипінің үлесін
              арттырды, бірақ еуропеоид қабаты толық жойылған жоқ – екі тип
              араласып, жаңа еуразиялық бейне қалыптасты.
            </p>
          </Card>

          <Card title="4. Қазақ хандығы кезеңі" icon="👑">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              XV–XIX ғасырларда Қазақ хандығы құрылғаннан кейін үш жүздің
              құрамындағы тайпалар араласып, этникалық және антропологиялық
              консолидация жүрді. Ноғай, сібір татарлары, қалмақ, қырғыз,
              қарақалпақ, өзбек тайпаларымен араласу жалғасты. Нәтижесінде
              қазіргі қазақ халқының еуразиялық аралас нәсілдік бейнесі
              түбегейлі қалыптасты.
            </p>
          </Card>
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>
          Қазақ шежіресінің ұлтты сақтап қалудағы маңызы
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          <Card title="1. Этникалық тұтастықты сақтау" icon="🤝">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Қазақ шежіресі рулар мен тайпалардың шығу тегін, жүздік
              құрылымды жүйелеп көрсетті. Бұл қазақтың этникалық
              тұтастығын сақтап, сыртқы қысым кезеңдерінде халықтың ұйысуына
              көмектесті. «Бәріміздің түбіміз бір» деген түсінік – шежіренің
              басты идеяларының бірі.
            </p>
          </Card>

          <Card title="2. Ұрпақ сабақтастығын қорғау" icon="📜">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Жеті атадан аспай қыз алыспау қағидасы қазақ шежіресінің
              маңызды бөлігі. Бұл ереже бір жағынан генетикалық денсаулықты
              сақтауға, екінші жағынан ата-бабаны тану арқылы тарихи сананы
              қалыптастыруға ықпал етті.
            </p>
          </Card>

          <Card title="3. Ассимиляциядан сақтау" icon="🛡️">
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Көшпелі ортада әртүрлі этностар араласса да, «кім қай ру?» деген
              сұрақтың мәдени маңызы жоғары болды. Шежіре қазақтың этникалық
              «паспорты» ретінде қызмет етіп, басқа халықтарға толық сіңіп
              кетуден қорғады.
            </p>
          </Card>
        </div>
      </section>

      <section style={{ marginBottom: 10 }}>
        <Card title="Қорытынды" icon="🌿">
          <p style={{ fontSize: 13, lineHeight: 1.7 }}>
            Қазақ шежіресі – ұлттың тірі жады. Ол нәсілдік «тазалықты» емес,
            туыстық байланыстарды, тарихи сабақтастықты және рухани бірлікті
            нығайтады. Жаһандану дәуірінде шежірені цифрлық форматта сақтау,
            мектеп бағдарламасына енгізу және отбасылық деңгейде жалғастыру –
            қазақ халқының этномәдени келбетін сақтаудың маңызды тетіктерінің
            бірі.
          </p>
        </Card>
      </section>
    </main>
  );
}

// =============================================
// ҚОЛДАНБА: НАВИГАЦИЯ ЖӘНЕ БЕТТЕР
// =============================================

type Page = "home" | "classification" | "generator" | "risk" | "genealogy";

function App() {
  const [page, setPage] = useState<Page>("home");

  const navButton = (id: Page, label: string) => (
    <button
      key={id}
      onClick={() => setPage(id)}
      style={{
        padding: "6px 12px",
        borderRadius: 999,
        border: "none",
        fontSize: 13,
        cursor: "pointer",
        background: page === id ? "#1d4ed8" : "transparent",
        color: page === id ? "#ffffff" : "#1f2933",
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ background: "#f3f4f6", minHeight: "100vh" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "10px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>🌍</span>
            <span style={{ fontWeight: 700, fontSize: 16 }}>
              «Нәсілдер» білімдік платформасы
            </span>
          </div>
          <nav
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "flex-end",
            }}
          >
            {navButton("home", "Басты бет")}
            {navButton("classification", "Нәсілдер классификациясы")}
            {navButton("generator", "Генерация")}
            {navButton("risk", "Қауіп-қатер")}
            {navButton("genealogy", "Қазақ шежіресі")}
          </nav>
        </div>
      </header>

      {page === "home" && <Home />}
      {page === "classification" && <Classification />}
      {page === "generator" && <Generator />}
      {page === "risk" && <Risk />}
      {page === "genealogy" && <Genealogy />}
    </div>
  );
}

export default App;
