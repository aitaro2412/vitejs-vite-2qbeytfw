import { useMemo, useState } from "react";

function StarRating({ value }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index} className={`text-base ${index < value ? "text-lime-300" : "text-slate-700"}`}>
          ★
        </span>
      ))}
    </div>
  );
}

const TEAM_FIELD_BG = "data:image/webp;base64," + [
  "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",
].join("");

const BENCH_SEAT_POSITIONS = [
  "left-[12.5%] top-[76.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[29%] top-[76.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[45.5%] top-[76.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[62%] top-[76.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[78.5%] top-[76.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[88.5%] top-[76.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[12.5%] top-[90.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[29%] top-[90.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[45.5%] top-[90.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[62%] top-[90.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[78.5%] top-[90.5%] -translate-x-1/2 -translate-y-1/2",
  "left-[88.5%] top-[90.5%] -translate-x-1/2 -translate-y-1/2",
];

const WEATHER_ICON_DATA = {
  晴れ: "data:image/webp;base64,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",
  曇り: "data:image/webp;base64,UklGRlQDAABXRUJQVlA4IEgDAACQEgCdASqEAFgAPlEkjkSjoiEV7GUsOAUEs4BlEO/ki3A/PFHgB3KZlrRi9HDiPqqAuQHaeu09dp7SjAV2YsGASyS5LpIVFJuDyct7mRQYBta2h2/2Qc24RuwZywJH+gpLUejHsxRr7cEXrTt605FnMI2uZPzxcu5lfAXJn9561LzgU9HaWNONg1gqUdfpVqA1q4mE03FhluGQUk2AAP79xz0GXSFj4prtAiI9Mcf53zBRQ7O6/AgArNOmUSmnyn0TpE/VKEH93TE17WZsqcB0fyYtlnNM9jXpovBzzl3JgYN9oZ0D6zsWJ1t9lOnTfIesy5J+YZXFXgFPPDWV6pGxCy9z7m3px2qIwztT3j5dj3MLaGinIEzSlnYidOusl0IHzf3e9KAj39djc4Z3wdSlnIHFk/Nje+lb/OGi/IuVRPnGOkVU4L0ugg68cLldM9wsLW57rqK7DJDA3zQNJTuzyYwSD+//tNCvgi3zBZg5UOmkd/fSVXa1OuOGSyEz9k4CVoWliIDWxIRhhC2yCKesey22QwOin1Y73fNAvkdXA349eiBWqvTl3AmDdxx6mMeIM/qnFyx1SzhQWTO63owxvMTnRATuukNH6KjRlXYXmF0703n5v9NVbNeh7DdcD7h806bDf3CLECeQsUwvIMekH4DeCBQTtDogCIBWLiS6DylZLUYZHEmee9H827HDSCquk0tOoHielDBQ3StQyyri81UCttu2hCLvYR3DbB/mGqT1RU2CLKrR9w9LWD6sJK6T0AKNAHbbo+VyQnbtSH0RPNGxxDrBWotPPUCMbY0S8luWiiZi7Bb3zNXMOseQk4iZvKJCXfPxygA3rmhGh5PoNEQ5yYLr0xFc5TZcjFt4UCoTFo7kEJnQM1p5b6FNmx+T4GuO65+tLS9TO97i4/u9oubXZz4+t7Pi42XsV3SYLwUn301Q1PQwqIEIyTSPoU0czV33D/or9yZ8lGQWKwOWYz1rOtd4nfuJR/LRBNPOytH6LHpH5kXLu0sYECA6/3VwyAX6WKrVRukN5YXknZfiEdDGHnJ9ox11jpFExsVxfwnuMse9RSc8BD+rl+04BB8nq7rHQjgKUwFj5juEyCj3yJsTFdgAAAA=",
  雨: "data:image/webp;base64,UklGRvAEAABXRUJQVlA4IOQEAADwFwCdASqEAFgAPlEij0SjoiGT2d48OAUEsoBmYkAqPjl24v8/6ptuBz26ntEpb7MuDgxpKZofkefZGda3bnAjCx3IzQleVkoQ51TVkPbQnhuKTnZHk57AmF1bcdxktI6O/q77+pov74j8fDFVNL8lxobEERPbCE1sPiIio+BHFTmt8C/XgYqmeQuS0nLtB7CtrMVJ8rTUezRpbB2w9at+9ofevR3EqACZZpDLqave+PivG4IGEZuXKC0IG54B+Rxd2HE+TNktAAD+/cc/5q7XehWEuv+HOf03tiv+m/ZHSH/gfQqOs7IbfICpinhXJPd4XaWQIUB8Fwf7JksGLBCo+t6bVAddbkrl7xvU4rdZVqgdNlDQd4cWNbdUNGYmcfkrIqEhD/jUNI0cfN/mPEihKOHrXDb5FlblOgyVwvfXQEOHQfTbXujP52ysYQYkNBUukc9onBBtVGIpzYejVjYkWNIgcgBYBFxIB5NBfpcbAGkYANYNDit55Fox7eM2W1RbrGHdddky/pReE4mLETAupXL5Hg+nNejgFsvO3qMzWr+HU4fKoVcxMPTLXKBK5FJNs7yFXHk7CVXYNkbjlHjTIxGmh6FdvG+1YlGStctaSqaGxsTgLuckilyuueXz9qXrC+ldomJFS934hvOHrB8/+09oDtlw051e7KYd7ZHd/T/kcDTFyXLUIZKogA2B4YbNrcwpEkcTHLFb6M8JY57u6eGKJhpz9MAK+qzGq0ksGFca2vdQnQJJnmbMDPpriRN4CXF18MnUMXrhZiscYvuWxuf4jNuc8x4OR3tOlUUkQBpa3eM0bLdSD8fRewk0HCr6VmBgJHx+cELTBnsCTPfF5VHjgNjS1tO3KBd1RRxeaJ1EXUImp2lfYGjpB1twdUhkqGK1NblprbX1GAzw0HhJYM5nnjE+tzjYlSS+rEpFvUsoLe5Hz9+Xuy1ad7kk5E2oBUntjog3JxO16MB7t8vxUoDcnR8hXy5BjXTO8sMXohoeOq+k5joK150KFM6wLbuHCnvl2M3SmaUqopEQ9hML8U/uPqrG0+uUMcDeVl3pcaIsbEQTdYYLDAvitRNJZgn4vsHwJ2fRbhUfv6wSgiEvaC/LBHhu85aECVzgi+EO0yt8WtLKsG0bcKHKy+2YP8mibTo4Rfds6vLDPr2cYnR/ANMKK/uo2FnLoTbezDpmz7YLa8xCcBe2BoFfaGds3SqInrG1My5FVLOFi6G518eXLYyiiGBcR/tY8meIV1CP09HiNcDKswp5vMNEoSmKN0za3ll9i35KcQUHIB2hcAxFSjzINWWAs5ejCtFxZ4WcEuH94zKBl2JHj62POZxGzWxoFfJ3kT/XJ0puPkSsmKB509LF4Kv5AsP/i3GkD1yRKXwAGAtQ387xGEZce4hZmcjI6tv5N4MzP7JadyQ0oMavIb/MCiYts5uvoRJUAJAvHPY7mAbNEWLgS1EGfjBjPshLUSYeaRE2VZHmfOkfy06b2cN5VCnczVta2DtjJpw1cvMzDGzmDPteKPdRb8m9yIfqvsL3Cd8fxz3qQrXeJgoix6Se4yUXLVLH84Jwy0wAmyWe+pclIOUUadvxHFFgZXrISkQs6m/c/+HUMs3BARS7wchm668RnLoY2Av53yvypjmDmyF2hQmyb0vjnB8CLRFFWriAAAA",
  雪: "data:image/webp;base64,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",
  雷雨: "data:image/webp;base64,UklGRhoFAABXRUJQVlA4IA4FAACQGQCdASqEAFgAPlEokEYjoqGhInv64HAKCWUA0iGCYw9IaZjxNunv5gP0l/UDfXetV9ADyt/2l+E39wPSRinlSG+bMI4LaReaH5Hvqn2DulR6KpLKsbL+0H0dyeWqtVqi61nS98qYCeDvcZwoNS+1cf9qHhhScJeXrMT/+Wu7rJGpB3QEnxHhZ7r9PtzllISPDfDnfWDojIliKushkPIMekFk+9E8NDNzHzpgFfMKsyOYRYw4KreJngSjD26OEZ8zu455Sdgg2e8LsQQvzoUqClhXJAAA/u0HLlXq8XG5PzIaq+7FZYCW5rdPyeCj2bEfb+DPj9yNNsUPr8/jBp3DWvPuxmDfFyBaoBtUU3nSBWYWe73UDdebTpwCkFSQRFnAdZ+MqQZw0E54EGGvrOJFCDGWbfQzKWwbIJe9y38U+YxNCATOwJ/bFRk2Gj+rlvwd4jh+snt7xbUmigvNVgnB/v7JNzef9ebeElX4inXRCQJFFko0XCPuuX6Lz6irWUGk8U+CMTg4Z0pRTuxmGzeXtmrRVfYvzM+v3anjs1UYh4LEEkN6v4JfTdhtEzjiH8a3qsIdmf4zw0Q6teT5QcZqIkxYdH88YF9GnPULMpmwmNDPLF+5LtM/9Gega4vC3w80yOS5TN5i+eDt2bTXfOZtf1ffeVofe25cLYZKQhjdW1E2U7WS8O5XvsluY/+h9u/K7oHopo1F4q1LiXYbrOtiBDkysoYU/3uBZdUeDp0n3d9xo+dAX9HRmuPTbYJWdpzn/E4/ErPx40+n/wa9iMJ+paXlQt5HPOasNyRGLIrUADVxb9ZOYAAyYgfHnkbngxwXJjLn2YOVsZvUcmaseCCwkS6Ou1VARHfR15mbxS1iZLQMjKTDlIP8OsenmGFfGb5fOj/ieX256P8iIdvJ7Rv1Vr4ZgcrW3RM2W/E2wydBZfSDLCFZKg/2KfphGerRrcvZwrK8JuJIGO7pq7oK0dT/ss/03C02KCaUU+7nrvzfW3J6joUEb3KsScYCGCmYFb8M//JsIZYP13stnzHzan/fqH2plM0B8Pfo2bCiQGWzG6DQkuaWDVrKmVbjIIu5mFmm72XKCK9q9JuOdkkzh693jZVUiuXbqtvpRDV0ieAp77OS9R9WHnny+fAi74IJ7/ohDpuUenW3/jFo/5jlsJd3FJHidh7ZlKMQ36Pjbx+CIxpk/JPXB+OX7VeIRDeWANrzwjAzQkU+iMU+3zgjD7PObQ8sWoTJpaRDGwFACXDIV08n8xnoavJXI7IeuP+V4iRg+btvpPpnjlfkND2KnM15zjF32OlLU64XyZ6EsYyqSM8OEaPr0EJmFpnLqhcbPxffwU2h615L1x3RfPPnHBZQon4aPoa3qSVB0TtecS1/+8huxGOoHPjJUFOh7DA1vSUv3JkePExtTeMhCWFmxdk9QjgcMRz+pDnCCr6T7XdM2kFUfET52QMR3l7fZQxD/1P2zWn/s0j183DWnN9axPyfetQseIDizfl/l/27PKJk3Z+3w0439MaBtOVyVBwKUkqoCCaqUqrKNP0e7+NjomLg5ZaUjm7WpNM7YYBV1lBEn1H62b6vA9su2Spt9fXWi392kEJa6nbLlsxK6QWbankpP/3/4462shYBfyWau/H0E36v3dIt1EYIhJIg2doMFsTdKPjrBorg/TatPD1W18ABCmxyKPNB9mmSiHSKNjBOWRMpi749RMFas2MA3QAA",
  霧: "data:image/webp;base64,UklGRuACAABXRUJQVlA4INQCAACQGQCdASqEAFgAPlEgjUQjoiEXHAWYOAUEtLbAWAbW+e9bNph4V/2MmuANld9/9/Uhoo9c769bKu4FLvB930B8EtEpB4TAhPQStLvBMbCrxms38ZFyGsuoJFaw7QRBB7VTOKQFDODnhHQL593aovdvT01ycTvEdkk6k0QKVO7ownknzwM3KLZ8f5eH7xq2HoUAtDfqVeqt9cqi+xQllZwnm6wso3jnErYYVHLZqpRhuBXE6t1E/5o8R1zjxTPHgqU52NXVRVK8Z69H5QblfjbDfHEURwAA/vn0Tmh8rQJqC2cPRqwC6TJpnB4pepAY4DgUMzWJl2enIFvhmH+Um+y4tCRZnTP0Nh1ZW2yjXurI1cS9zS3N+jNeNc0RH8zIxN1t+UeWCWiccgNwvVP7lWLk0/HNrSkl5aAoBX6PMDbSh5TU/vv7wI9hfl4nAvVK8/I6F9DrUdXOW2B5OnxUm5kv5RMdmtqskSMqxuKYxR79Y3a/Mlhovr8h5UVUwtokQHnKeS+WBO4d1XKS8woQuTgSNzSFlmnfmtuIp6d0cP8lfbccU0tjyvjUXoN2ZtZU7q6804F2wJerlRgUgTg5AHgXPBvkDsmpBww8S+cc+5IYxwKC4HBaMznMkrceZStmP9GGAE2sVdPqB/SrwonW6Cu+cBV503bB+crUelAnsAU0ihGlSUeUncQO+ZHlaVC1a5oYZ4sTzXxwlPMHvmyse04+jPG0nu6aH9yyhdE9IRygeR5g5lOFKIEEUojNXHrLiCeD679W9OpULFhzXdT1wWwap2UsdFOOnjh6vPDjKZ+xNSiayihdjqzI3nOjNlaitI9Y/vIo7U9F3YDgPkQowHQq2ua7zDRzivaPEEJ8xP9a4ZEYqJlwsrqE4EP09rF07tsoLnVNXyekJrRlFpS7WzOYEEEsguquZdes5O4FJWvBZIhJfI4N+wLlvRVHMk81VpUIAAAA=",
};

const WEATHER_TONE = {
  晴れ: "border-yellow-300/30 bg-yellow-300/10 text-yellow-100",
  曇り: "border-slate-500/40 bg-slate-500/10 text-slate-100",
  雨: "border-sky-400/30 bg-sky-400/10 text-sky-100",
  雪: "border-cyan-200/40 bg-cyan-100/10 text-cyan-50",
  雷雨: "border-violet-400/30 bg-violet-400/10 text-violet-100",
  霧: "border-slate-400/30 bg-slate-300/10 text-slate-100",
  屋内: "border-slate-400/30 bg-slate-400/10 text-slate-100",
};

const parseWeatherParts = (label) =>
  label.includes("/") ? label.split("/").map((part) => part.trim()) : label.includes("のち") ? label.split("のち").map((part) => part.trim()) : [label];

function WeatherBadge({ label, compact = false }) {
  const parts = parseWeatherParts(label);
  const toneKey = parts.find((part) => WEATHER_TONE[part]) ?? "屋内";
  return (
    <div className={`inline-flex items-center gap-2 rounded-2xl border px-3 py-2 ${WEATHER_TONE[toneKey]}`}>
      <div className="flex items-center gap-1.5">
        {parts.map((part, index) => (
          <div key={`${label}-${part}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && <span className="text-[10px] text-slate-400">/</span>}
            {WEATHER_ICON_DATA[part] ? (
              <img src={WEATHER_ICON_DATA[part]} alt={part} className={`${compact ? "h-6 w-9" : "h-7 w-10"} rounded-lg object-cover`} />
            ) : (
              <div className={`${compact ? "h-6 w-9" : "h-7 w-10"} flex items-center justify-center rounded-lg bg-[#0F141B] text-[11px] font-bold text-slate-200`}>
                屋内
              </div>
            )}
          </div>
        ))}
      </div>
      <span className={`${compact ? "text-xs" : "text-sm"} font-semibold`}>{label}</span>
    </div>
  );
}

function VenueWeatherRow({ venue, weather, compact = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "text-xs" : "text-sm"} text-slate-400`}>
      <span>{venue}</span>
      <span className="text-slate-600">/</span>
      <WeatherBadge label={weather} compact={compact} />
    </div>
  );
}

function Breadcrumbs({ items, onNavigate }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={`${item.label}-${index}`} className="flex items-center gap-2">
            {item.page && !isLast ? (
              <button
                type="button"
                onClick={() => onNavigate(item.page)}
                className="transition hover:text-lime-300"
              >
                {item.label}
              </button>
            ) : (
              <span className={isLast ? "font-semibold text-slate-200" : ""}>{item.label}</span>
            )}
            {!isLast && <span className="text-slate-600">/</span>}
          </div>
        );
      })}
    </div>
  );
}

export default function FSBaseballHomePage() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedTeam, setSelectedTeam] = useState("阪神");
  const [selectedPlayer, setSelectedPlayer] = useState("近本 光司");
  const [playersSearch, setPlayersSearch] = useState("");
  const [playersTeamFilter, setPlayersTeamFilter] = useState("すべて");
  const [playersPositionFilter, setPlayersPositionFilter] = useState("すべて");
  const [playerActionMessage, setPlayerActionMessage] = useState("");
  const [selectedRankingLeague, setSelectedRankingLeague] = useState("central");
  const [selectedGameId, setSelectedGameId] = useState("阪神-巨人");
  const [selectedRuleType, setSelectedRuleType] = useState("Yahoo");
  const [pendingRuleType, setPendingRuleType] = useState("Yahoo");
  const [glossarySearch, setGlossarySearch] = useState("");
  const [selectedPlayerStatsView, setSelectedPlayerStatsView] = useState("current");
  const [currentPlan, setCurrentPlan] = useState("Free");
  const CANVAS_PING = true;
  const [teamDisplayMode, setTeamDisplayMode] = useState("standard");
  const [hoveredNavKey, setHoveredNavKey] = useState(null);
  const [mobileNavKey, setMobileNavKey] = useState(null);
  const [scheduleView, setScheduleView] = useState("today");
  const [playersView, setPlayersView] = useState("featured");

  const news = [
    {
      title: "巨人・田中将大が次回先発へ　調整順調",
      tag: "注目ニュース",
      time: "1時間前",
    },
    {
      title: "阪神・近本が実戦復帰　スタメン濃厚",
      tag: "公示/出場情報",
      time: "2時間前",
    },
    {
      title: "ソフトバンク・山川が4戦連発　好調キープ",
      tag: "トレンド",
      time: "3時間前",
    },
    {
      title: "広島、予告先発は床田　中日戦でカード頭",
      tag: "予告先発",
      time: "4時間前",
    },
  ];

  const playerScheduleData = {
    "近本 光司": {
      today: { status: "スタメン濃厚", matchup: "阪神 vs 巨人", note: "1番・中堅想定。スタメン確定後は優先して入れたい枠です。" },
      next: { status: "次戦も出場見込み", matchup: "阪神 vs DeNA", note: "上位打線継続想定。今後も機動力枠として見やすいです。" },
    },
    "山川 穂高": {
      today: { status: "先発濃厚", matchup: "日本ハム vs ソフトバンク", note: "中軸想定。長打と打点を取りにいく日として見やすいです。" },
      next: { status: "次戦も先発有力", matchup: "ソフトバンク vs 楽天", note: "相手次第で長打枠の優先度を維持しやすいです。" },
    },
    "床田 寛樹": {
      today: { status: "予告先発確定", matchup: "中日 vs 広島", note: "先発投手として起用判断しやすい日です。" },
      next: { status: "次回先発見込み", matchup: "広島 vs 巨人", note: "次回も先発軸として確認したい候補です。" },
    },
    "村上 宗隆": {
      today: { status: "出場見込み", matchup: "DeNA vs ヤクルト", note: "スタメン確定後に最終判断したい枠です。" },
      next: { status: "次戦も出場見込み", matchup: "ヤクルト vs 中日", note: "状態次第で見直したいです。" },
    },
    "柳 裕也": {
      today: { status: "本日は登板なし", matchup: "中日 vs 広島", note: "今日の起用候補ではなく、次回先発の確認対象です。" },
      next: { status: "次回先発見込み", matchup: "中日 vs 阪神", note: "次戦のカード条件を見て判断したいです。" },
    },
  };

  const recentResultsDays = [
    {
      date: "4/13(日)",
      games: [
        { card: "ソフトバンク 6 - 4 日本ハム", note: "山川2ラン / 終盤に逆転" },
        { card: "阪神 4 - 2 巨人", note: "近本2安打 / 才木7回1失点" },
        { card: "DeNA 3 - 1 ヤクルト", note: "東7回1失点 / 牧2打点" },
      ],
    },
    {
      date: "4/12(土)",
      games: [
        { card: "日本ハム 5 - 2 ソフトバンク", note: "万波3打点 / 伊藤7回2失点" },
        { card: "巨人 5 - 3 阪神", note: "岡本が決勝打 / 大勢セーブ" },
        { card: "広島 2 - 1 中日", note: "床田7回1失点 / 接戦" },
      ],
    },
    {
      date: "4/11(金)",
      games: [
        { card: "ソフトバンク 7 - 3 日本ハム", note: "栗原・山川で5打点" },
        { card: "阪神 6 - 1 巨人", note: "森下3打点 / 中継ぎ完封リレー" },
        { card: "DeNA 5 - 2 ヤクルト", note: "宮﨑が中押し打" },
      ],
    },
  ];

  const scheduleCalendarDays = [
  { date: "4/14(月)", status: "本日", items: ["18:00 阪神 vs 巨人 / 東京ドーム / 屋内", "18:00 DeNA vs ヤクルト / 神宮球場 / 曇り", "18:00 中日 vs 広島 / マツダスタジアム / 曇り/雨", "18:30 日本ハム vs ソフトバンク / みずほPayPayドーム / 屋内"] },
  { date: "4/15(火)", status: "予定", items: ["18:00 阪神 vs DeNA / 甲子園 / 晴れ", "18:00 巨人 vs 広島 / 東京ドーム / 屋内", "18:30 楽天 vs ソフトバンク / 楽天モバイルパーク / 曇り"] },
  { date: "4/16(水)", status: "予定", items: ["18:00 阪神 vs DeNA / 甲子園 / 曇り", "18:00 巨人 vs 広島 / 東京ドーム / 屋内", "18:30 ロッテ vs 日本ハム / ZOZOマリン / 霧/曇り"] },
  { date: "4/17(木)", status: "予定", items: ["18:00 ヤクルト vs 中日 / 神宮球場 / 曇り/晴れ", "18:00 オリックス vs 楽天 / 京セラドーム / 屋内"] },
  { date: "4/18(金)", status: "予定", items: ["18:00 阪神 vs 広島 / 甲子園 / 晴れ", "18:00 巨人 vs ヤクルト / 東京ドーム / 屋内", "18:30 ソフトバンク vs 楽天 / みずほPayPayドーム / 屋内"] },
  { date: "4/19(土)", status: "予定", items: ["14:00 阪神 vs 広島 / 甲子園 / 晴れ/曇り", "14:00 巨人 vs ヤクルト / 東京ドーム / 屋内", "14:00 日本ハム vs ロッテ / エスコンF / 屋内"] },
  { date: "4/20(日)", status: "予定", items: ["14:00 阪神 vs 広島 / 甲子園 / 雨/曇り", "14:00 DeNA vs 中日 / 横浜スタジアム / 晴れ", "13:00 西武 vs オリックス / ベルーナドーム / 曇り"] },
];

  const aiDiagnosisData = {
    title: "AI編成診断",
    subtitle: "出場確度、打順、相手投手、球場環境、得点期待を軸に、仮編成から確定で詰めるための判断ガイド",
    summary: "今日は上位打線と安定先発を優先した方が組みやすい日です。まず仮編成を作り、スタメン確定後に未確定枠だけを差し替える形が向いています。",
    confidence: {
      score: 82,
      label: "公開情報ベースでは中〜高",
      status: "予告先発反映 / スタメン一部未確定",
      note: "海外大手ツールで公開されている考え方を踏まえ、出場確度・打順/役割・相手投手との相性・球場/天候・チーム得点期待・直近成績を反映する前提に寄せています。ownership や contest 構造は、大会連携をする段階で追加したい要素です。",
      factors: [
        { label: "出場確度", value: "高", detail: "スタメン濃厚、出場見込み、登板なしを最優先で反映" },
        { label: "打順 / 役割", value: "高", detail: "上位打線、中軸、先発ローテなどの役割安定度を反映" },
        { label: "相手投手・左右相性", value: "高", detail: "相手先発、左右、得点圏や対戦傾向を加味" },
        { label: "球場 / 天候", value: "中", detail: "球場特性や天候で長打・得点の伸びやすさを補正" },
        { label: "チーム得点期待", value: "中", detail: "カード全体の得点期待や試合環境を反映" },
      ],
    },
    scoring: [
      { label: "出場確度", weight: 25, note: "その日出るかどうかを最重視。ここが弱い選手は基本的に上げにくい" },
      { label: "打順 / 役割", weight: 15, note: "上位打線・中軸・先発ローテなど、役割の安定を評価" },
      { label: "相手投手 / 左右相性", weight: 15, note: "相手先発、左右別、得点圏や最近の対戦傾向を反映" },
      { label: "球場 / 天候", weight: 10, note: "長打が出やすい球場か、投手寄りの条件かを補正" },
      { label: "チーム得点期待", weight: 15, note: "試合全体の得点期待やカード環境を反映" },
      { label: "直近の調子", weight: 10, note: "打率、長打、投球回、奪三振など直近の流れを反映" },
      { label: "ルール適合", weight: 10, note: "ポイント制かカテゴリ制かなど、見ているルールとの相性を反映" },
    ],
    recommendedBatters: [
      { player: "近本 光司", score: 91, reasons: ["スタメン濃厚", "盗塁期待が高い", "今日のカード相性が良い"] },
      { player: "山川 穂高", score: 86, reasons: ["中軸想定", "長打期待が高い", "打点狙いの日に向く"] },
      { player: "森下 翔太", score: 82, reasons: ["先発濃厚", "中軸候補", "打点機会を見込みやすい"] },
    ],
    recommendedPitchers: [
      { player: "床田 寛樹", score: 89, reasons: ["予告先発確定", "投球回を見込みやすい", "先発軸として安定"] },
      { player: "東 克樹", score: 84, reasons: ["安定型先発", "投手寄りカード向き", "大崩れしにくい"] },
    ],
    bench: [
      { player: "万波 中正", score: 78, reasons: ["長打期待は高い", "試合展開次第で一気に上げたい", "ベンチから様子を見やすい"] },
      { player: "東 克樹", score: 76, reasons: ["安定型先発", "投手寄りカード向き", "無理に外しにくい"] },
    ],
    sit: [
      { player: "村上 宗隆", score: 58, reasons: ["状態確認待ち", "相手先発との相性注意", "確定後に再判断したい"] },
      { player: "柳 裕也", score: 44, reasons: ["本日は登板なし", "今日の編成対象ではない", "次回先発待ち"] },
    ],
  };

  const rulesPageData = {
    Yahoo: {
      label: "Yahoo Fantasy Baseball",
      format: "シーズン型の王道",
      lineup: "基本設定では Roster Changes が Daily - Today。標準ロスターは C, 1B, 2B, 3B, SS, OF×3, Util×2, SP×2, RP×2, P×4, BN×5, IL×4。",
      scoring: "公開リーグでは Head-to-Head Points、Head-to-Head Categories、Rotisserie などを選べます。カテゴリ制の標準例は R / HR / RBI / SB / AVG と W / SV / K / ERA / WHIP。",
      dh: "DH専用枠ではなく Util を使う考え方が基本です。Yahoo公式では Util は『Any non-pitcher』です。",
      fit: "FUNPICKで最初に案内する基準として使いやすい王道型です。",
    },
    ESPN: {
      label: "ESPN Fantasy Baseball",
      format: "シーズン型の王道",
      lineup: "Daily では個別ロックが基本。標準ロスターの考え方は C, 1B, 2B, 3B, SS, OF×3, 7P, UT とベンチ。",
      scoring: "Rotisserie / H2H Points / H2H Each Category / H2H Most Categories / Season Points の5形式があります。",
      dh: "DH-only 選手は UT で使うのが基本ですが、ESPNでは DH がポジションとして扱われるルール説明もあります。リーグ設定次第で見え方が変わります。",
      fit: "Yahooより設定差が出やすいので、参加リーグの形式確認が特に大事です。",
    },
    DraftKings: {
      label: "DraftKings MLB",
      format: "DFS（日替わり）",
      lineup: "ラインナップは 6 FLEX。両チームから最低1人ずつ必要で、1チームから打者は最大4人まで。",
      scoring: "完全ポイント制で、投球回・奪三振・勝利・失点などに点数が付きます。シーズン型ではなく、その日のコンテスト単位で競います。",
      dh: "DH枠ではなく FLEX で選ぶタイプです。DHの概念をUIに強く持ち込む必要は薄いです。",
      fit: "日替わりの短期勝負向き。組み替える頻度が高く、当日の最適解を狙う人向けです。"
    },
    Fantrax: {
      label: "Fantrax",
      format: "カスタム型",
      lineup: "リーグごとの差が大きく、UT や OF の数、投手枠、ロック方法もかなり変えられます。",
      scoring: "カテゴリ制もポイント制も柔軟に設定可能です。",
      dh: "DHを使うリーグもあれば、UT で吸収するリーグもあります。固定前提では考えない方が安全です。",
      fit: "自由度が高い分、参加リーグの実ルール確認が最優先です。",
    },
    FSJ: {
      label: "FSJ SPORTS",
      format: "独自のシーズン総合型",
      lineup: "正選手28名 + 補欠12名。正選手は 捕手2 / 一塁2 / 二塁2 / 三塁2 / 遊撃2 / 外野6 / 指名打者2 / 先発6 / リリーフ3 / スウィング投手1。正選手の年俸合計は30億円以下。",
      scoring: "打率・本塁打・打点・盗塁数・得点 と、防御率・勝利・セーブ・WHIP・三振 の10項目で競うロト型。25チーム単位のリーグ順位と、全体の総合順位があります。",
      dh: "FSJ SPORTS では DH が明確に2枠あります。さらに打者なら誰でも入れられる『指名打者』枠、投手なら誰でも入れられる『スウィング投手』枠があります。",
      fit: "日本向けで、DH を明示的に使う珍しい実例です。将来ルール別UIを考えるなら、FSJ型は別パターン候補になります。",
    },
  };

  const ruleSelectionCards = {
  Yahoo: "王道のシーズン型。迷ったらまずコレ",
  ESPN: "シーズン型。差が出やすく、参加リーグ確認向き",
  DraftKings: "日替わりの短期勝負向き。組み替える頻度が高く、当日の最適解を狙う人向け",
  Fantrax: "カスタム性が高い。玄人向け。参加リーグの本組みに寄せたい人向け",
  FSJ: "日本向け独自ルール。DHや年俸制を意識するならこれ",
};

const rulesQuickMeta = {
    Yahoo: {
      summary: "Yahoo Fantasy Baseball は、シーズンを通して運用する王道のファンタジーベースボールです。Util 枠を使うことが多く、初めて比較する基準として見やすいルールです。",
      highlights: [
        "シーズン型の王道で、長くチームを運用する感覚に向いています。",
        "カテゴリ制とポイント制の両方があり、参加リーグで採点方式が変わります。",
        "DH 固定よりも Util を使う考え方が中心です。",
      ],
      bestFor: "長くチームを育てながら、毎日の調整も楽しみたい人向け。",
      tags: ["シーズン型", "カテゴリ制/ポイント制", "Util中心"],
    },
    ESPN: {
      summary: "ESPN Fantasy Baseball は、シーズン型をベースにしつつ、リーグ設定の差が大きく出やすいサービスです。参加リーグごとの差を確認しながら見るのが大事です。",
      highlights: [
        "シーズン型が中心ですが、設定差が大きめです。",
        "Rotisserie や Head to Head Points など複数形式があります。",
        "DH の扱いもリーグ設定で見え方が変わります。",
      ],
      bestFor: "Yahoo より設定を細かく見たい人や、リーグ差を意識して遊ぶ人向け。",
      tags: ["シーズン型", "設定差が大きい", "UT/DH混在"],
    },
    DraftKings: {
      summary: "DraftKings MLB は、毎日コンテスト単位で組み直す DFS 型です。シーズンを通して固定チームを育てるというより、その日の最適解を狙う遊び方に近いです。",
      highlights: [
        "毎日組み直す DFS 型です。",
        "完全ポイント制で、当日の成績を点数に変換して競います。",
        "DH 枠ではなく FLEX の考え方で整理されます。",
      ],
      bestFor: "組み替える頻度が高く、当日の最適解を狙う人向け。",
      tags: ["DFS", "ポイント制", "FLEX型"],
    },
    Fantrax: {
      summary: "Fantrax はカスタム性が非常に高く、参加リーグの設定確認が最優先になるタイプです。『Fantrax ではこう』より『自分のリーグではこう』で見る必要があります。",
      highlights: [
        "カスタム性が高く、リーグごとに差が大きいです。",
        "カテゴリ制もポイント制も細かく設定できます。",
        "DH や Util の扱いも固定ではありません。",
      ],
      bestFor: "自由度の高い海外リーグや独自ルールを楽しみたい人向け。",
      tags: ["カスタム型", "自由度高い", "要リーグ確認"],
    },
    FSJ: {
      summary: "FSJ SPORTS は、日本向けの独自シーズン総合型です。DH を明示的に持つ点や、年俸制で編成する点が特徴で、他の海外系ルールとかなり感覚が違います。",
      highlights: [
        "日本向けの独自シーズン型です。",
        "年俸制で正選手と補欠を組み、10カテゴリで競います。",
        "DH 枠が明示的に存在する珍しいルールです。",
      ],
      bestFor: "日本語環境でしっかりしたシーズン運用をしたい人向け。",
      tags: ["日本向け", "年俸制", "DH明示"],
    },
  };

  const glossarySections = [
    {
      key: "fs-basic",
      title: "FSの基本用語",
      description: "ファンタジースポーツ全体でよく使われる基本ワードです。",
      items: [
        { ja: "ヘッドトゥヘッド", en: "Head to Head", short: "H2H", desc: "1対1で週ごとや期間ごとに勝敗を決める形式です。Head to Head Points や Head to Head Categories のように派生があります。" },
        { ja: "ロト", en: "Rotisserie", short: "Roto", desc: "シーズン全体でカテゴリごとの順位点を積み上げる伝統的な形式です。" },
        { ja: "ポイントリーグ", en: "Points League", short: "Points", desc: "安打・本塁打・奪三振などに点数が付き、合計ポイントで競う形式です。" },
        { ja: "カテゴリーリーグ", en: "Category League", short: "Category", desc: "本塁打や盗塁、防御率などのカテゴリごとに競う形式です。" },
        { ja: "デイリーファンタジースポーツ", en: "Daily Fantasy Sports", short: "DFS", desc: "その日やそのコンテスト単位でチームを作って遊ぶ短期型です。" },
        { ja: "サラリーキャップ", en: "Salary Cap", short: "Cap", desc: "予算や年俸上限の中で選手を編成する考え方です。" },
        { ja: "スネークドラフト", en: "Snake Draft", short: "Snake", desc: "指名順が往復する一般的なドラフト方式です。" },
        { ja: "オークションドラフト", en: "Auction Draft", short: "Auction", desc: "予算を使って入札しながら選手を取るドラフト方式です。" },
        { ja: "キーパーリーグ", en: "Keeper League", short: "Keeper", desc: "前シーズンから一部の選手を持ち越して遊ぶリーグ形式です。" },
        { ja: "ダイナスティリーグ", en: "Dynasty League", short: "Dynasty", desc: "長期運用を前提に、若手や将来性も重視して遊ぶ形式です。" },
        { ja: "マッチアップ", en: "Matchup", short: "Matchup", desc: "対戦相手やその週の勝負単位を指す言葉です。" },
        { ja: "平均指名順位", en: "Average Draft Position", short: "ADP", desc: "ドラフトで平均的に何番目くらいに指名されるかを示す目安です。" },
      ],
    },
    {
      key: "roster",
      title: "編成・運用の用語",
      description: "ロスター、ベンチ、取引など、チーム管理で使う言葉です。",
      items: [
        { ja: "ラインナップ", en: "Lineup", short: "Lineup", desc: "その日に出す先発メンバーや起用枠のことです。" },
        { ja: "ロスター", en: "Roster", short: "Roster", desc: "自分のチーム全体に登録している選手構成のことです。" },
        { ja: "ベンチ", en: "Bench", short: "BN", desc: "控え選手を置く枠です。今日すぐには起用しないが保持しておきたい選手を置きます。" },
        { ja: "ユーティリティ", en: "Utility", short: "UT / UTIL", desc: "複数ポジションをまたいで野手を入れられる汎用枠です。" },
        { ja: "フレックス", en: "Flex", short: "FLEX", desc: "指定条件の中から自由に選手を入れられる枠です。DFSでよく使われます。" },
        { ja: "フリーエージェント", en: "Free Agent", short: "FA", desc: "どのチームにも取られていない選手です。" },
        { ja: "ウェーバー", en: "Waivers", short: "Waiver", desc: "選手取得に順番や待機時間がある仕組みです。" },
        { ja: "ウェーバーワイヤー", en: "Waiver Wire", short: "Wire", desc: "追加候補になっている選手の流通枠を指す言い方です。" },
        { ja: "トレード", en: "Trade", short: "Trade", desc: "他チームと選手を交換することです。" },
        { ja: "トランザクション", en: "Transaction", short: "Transaction", desc: "追加・削除・入替・移動など、ロスターに対する操作全般を指します。" },
        { ja: "ロック", en: "Lock", short: "Lock", desc: "開催サイト側で、その時間を過ぎると編成変更できなくなる締切です。" },
        { ja: "ストリーマー", en: "Streamer", short: "Streamer", desc: "短期起用前提でスポット的に使う選手のことです。" },
        { ja: "ウェーバー優先順位", en: "Waiver Priority", short: "Priority", desc: "ウェーバーで誰が先に選手を取れるかを示す順番です。" },
        { ja: "入札予算", en: "Free Agent Acquisition Budget", short: "FAAB", desc: "フリーエージェント獲得に使う仮想予算です。" },
        { ja: "デイリー・トゥデイ", en: "Daily Today", short: "Daily Today", desc: "その日分のラインナップを当日単位で更新する設定を指します。" },
        { ja: "デイリー・トゥモロー", en: "Daily Tomorrow", short: "Daily Tomorrow", desc: "翌日分のラインナップを前日までに調整する設定を指します。" },
        { ja: "複数ポジション適性", en: "Multi-Position Eligibility", short: "Eligibility", desc: "1人の選手が複数のポジションで使える状態です。" },
      ],
    },
    {
      key: "positions",
      title: "野球のポジション略語",
      description: "C や SS など、野球でよく見るポジション略語です。",
      items: [
        { ja: "捕手", en: "Catcher", short: "C", desc: "キャッチャーを表す略語です。" },
        { ja: "一塁手", en: "First Baseman", short: "1B", desc: "ファーストを表す略語です。" },
        { ja: "二塁手", en: "Second Baseman", short: "2B", desc: "セカンドを表す略語です。" },
        { ja: "三塁手", en: "Third Baseman", short: "3B", desc: "サードを表す略語です。" },
        { ja: "遊撃手", en: "Shortstop", short: "SS", desc: "ショートを表す略語です。" },
        { ja: "左翼手", en: "Left Field", short: "LF", desc: "レフトを表す略語です。" },
        { ja: "中堅手", en: "Center Field", short: "CF", desc: "センターを表す略語です。" },
        { ja: "右翼手", en: "Right Field", short: "RF", desc: "ライトを表す略語です。" },
        { ja: "外野手", en: "Outfielder", short: "OF", desc: "外野全体をまとめたポジション表記です。" },
        { ja: "指名打者", en: "Designated Hitter", short: "DH", desc: "守備には就かず、打撃専門で出場する枠です。" },
        { ja: "先発投手", en: "Starting Pitcher", short: "SP", desc: "先発で投げる投手を表します。" },
        { ja: "リリーフ投手", en: "Relief Pitcher", short: "RP", desc: "中継ぎや抑えを含む救援投手です。" },
        { ja: "抑え投手", en: "Closer", short: "CL", desc: "試合終盤のセーブ場面を担当する投手です。" },
        { ja: "投手", en: "Pitcher", short: "P", desc: "投手全体をまとめた枠や表記です。" },
        { ja: "内野手", en: "Infielder", short: "INF / IF", desc: "内野全体をまとめた表記です。" },
        { ja: "負傷者リスト", en: "Injured List", short: "IL", desc: "故障や離脱中の選手を置く枠です。" },
      ],
    },
    {
      key: "stats",
      title: "野球の成績略語",
      description: "ランキングや成績表で見かける主要な英語略語です。",
      items: [
        { ja: "打率", en: "Batting Average", short: "AVG", desc: "打者のヒット率を示す代表的な指標です。" },
        { ja: "出塁率", en: "On-Base Percentage", short: "OBP", desc: "四球や死球も含めて塁に出た割合を示します。" },
        { ja: "長打率", en: "Slugging Percentage", short: "SLG", desc: "単打・二塁打・三塁打・本塁打の重みを反映した指標です。" },
        { ja: "OPS", en: "On-base Plus Slugging", short: "OPS", desc: "出塁率と長打率を足した打撃指標です。" },
        { ja: "本塁打", en: "Home Runs", short: "HR", desc: "ホームラン数です。" },
        { ja: "打点", en: "Runs Batted In", short: "RBI", desc: "打者が打席で得点を生んだ数です。" },
        { ja: "盗塁", en: "Stolen Bases", short: "SB", desc: "走者が次の塁を盗んだ数です。" },
        { ja: "得点", en: "Runs", short: "R", desc: "ホームインして記録された得点です。" },
        { ja: "防御率", en: "Earned Run Average", short: "ERA", desc: "自責点ベースで投手の失点率を示す代表指標です。" },
        { ja: "投球回", en: "Innings Pitched", short: "IP", desc: "投手が何イニング投げたかを示します。" },
        { ja: "奪三振", en: "Strikeouts", short: "K / SO", desc: "投手が三振を奪った数です。" },
        { ja: "勝利", en: "Wins", short: "W", desc: "投手勝利数です。" },
        { ja: "敗戦", en: "Losses", short: "L", desc: "投手敗戦数です。" },
        { ja: "セーブ", en: "Saves", short: "SV", desc: "抑え投手などが記録する救援成功数です。" },
        { ja: "ホールド", en: "Holds", short: "HLD", desc: "中継ぎ投手のつなぎ成功を評価する記録です。" },
        { ja: "WHIP", en: "Walks plus Hits per Inning Pitched", short: "WHIP", desc: "1イニングあたりに許した走者数を示します。" },
        { ja: "クオリティスタート", en: "Quality Start", short: "QS", desc: "先発投手が一定以上の内容で試合を作った時に使われる指標です。" },
        { ja: "打席", en: "Plate Appearances", short: "PA", desc: "打者が打席に立った総数です。" },
        { ja: "打数", en: "At Bats", short: "AB", desc: "打率計算などに使う正式な打数です。" },
        { ja: "安打", en: "Hits", short: "H", desc: "ヒット数です。" },
        { ja: "二塁打", en: "Doubles", short: "2B", desc: "二塁打の数です。" },
        { ja: "三塁打", en: "Triples", short: "3B", desc: "三塁打の数です。" },
        { ja: "四球", en: "Walks", short: "BB", desc: "打者が四球で出塁した数、または投手が与えた四球数です。" },
        { ja: "死球", en: "Hit By Pitch", short: "HBP", desc: "死球による出塁数です。" },
        { ja: "総塁打", en: "Total Bases", short: "TB", desc: "単打・二塁打・三塁打・本塁打の価値を合計した塁打数です。" },
        { ja: "長打", en: "Extra-Base Hits", short: "XBH", desc: "二塁打・三塁打・本塁打をまとめた表現です。" },
        { ja: "1イニングあたり奪三振", en: "Strikeouts per Nine Innings", short: "K/9", desc: "9イニング換算でどれだけ三振を奪うかを示します。" },
        { ja: "1イニングあたり与四球", en: "Walks per Nine Innings", short: "BB/9", desc: "9イニング換算でどれだけ四球を出すかを示します。" },
        { ja: "セーブプラスホールド", en: "Saves Plus Holds", short: "SV+H", desc: "セーブとホールドを合算して救援投手を評価する形式です。" },
      ],
    },
    {
      key: "funpick",
      title: "FUNPICKで使う用語",
      description: "このサイト内で出てくる判断ワードやページ用語です。",
      items: [
        { ja: "試合日程", en: "Schedule", short: "Schedule", desc: "その日のカードや今後の試合予定を確認するページです。" },
        { ja: "予告先発", en: "Probable Pitcher", short: "Probable", desc: "試合前に予定されている先発投手の情報です。" },
        { ja: "今日の評価", en: "Today’s Rating", short: "Rating", desc: "選手単体で見た当日の評価です。" },
        { ja: "スタメン推奨", en: "Recommended Starters", short: "Starter", desc: "野手で優先して先発起用したい候補を示します。" },
        { ja: "先発投手推奨", en: "Recommended Starting Pitchers", short: "SP Recommendation", desc: "投手の中で先発起用を優先したい候補です。" },
        { ja: "ベンチ推奨", en: "Bench Recommendation", short: "Bench", desc: "先発固定ではなく、状況を見ながら控えに置きたい候補です。" },
        { ja: "見送り候補", en: "Fade Candidate", short: "Fade", desc: "今日は無理に起用しなくてよい候補です。" },
        { ja: "確定状況", en: "Lineup Status", short: "Status", desc: "スタメン確定や予告先発確定など、情報の固まり具合を示します。" },
        { ja: "起用トレンド", en: "Usage Trend", short: "Trend", desc: "最近どの選手が人気か、どのタイプが使われやすいかの流れです。" },
        { ja: "今後の見通し", en: "Outlook", short: "Outlook", desc: "数試合先まで見た時の使いやすさや注意点の整理です。" },
        { ja: "注目選手", en: "Featured Players", short: "Featured", desc: "今日のカードや状況に合っていて、優先して見たい選手です。" },
        { ja: "要注意選手", en: "Risk Watch Players", short: "Risk Watch", desc: "状態や相性面で慎重に見たい選手です。" },
        { ja: "カードの性格", en: "Matchup Profile", short: "Profile", desc: "得点期待度や長打発生度など、その試合全体の特徴を整理したものです。" },
        { ja: "対戦データ", en: "Head-to-Head Data", short: "H2H Data", desc: "今季対戦や直近対戦結果など、両チームの比較材料です。" },
        { ja: "AI編成診断", en: "AI Lineup Diagnosis", short: "Diagnosis", desc: "スタメン推奨、ベンチ推奨、見送り候補をまとめて判断するページです。" },
      ],
    },
  ];

  const games = [
    {
      home: "巨人",
      away: "阪神",
      venue: "東京ドーム",
      weather: "屋内",
      time: "18:00",
      pitchers: "田中将大 vs 才木浩人",
      status: "試合前",
      environment: ["打者やや有利", "起用候補あり", "FS注目カード"],
      profile: { score: 82, axes: { 得点期待度: 4, 長打発生度: 3, 盗塁発生度: 4, 先発投手影響度: 3, 試合展開の読みやすさ: 4, 変動リスク: 2 } },
      certainty: "予告先発確定 / スタメン待ち",
      trend: "近本・森下の起用人気上昇中",
      outlook: "今後も打者中心で見やすいカード",
      difficulty: "普通",
      memo: "出塁と機動力を取りにいく編成向き。上位打線の打者を軸にしながら、長打一本狙いに寄せすぎない方が組みやすいカードです。",
      headline: "機動力と中軸の破壊力が交差する、今日の主役候補カード。",
      starters: {
        home: {
          name: "田中将大",
          team: "巨人",
          hand: "右投右打",
          season: { games: 2, era: "2.70", innings: "13.1", so: 8, whip: "1.05" },
          recentGames: [
            "4/10 DeNA戦 7回1失点 / 96球",
            "4/03 広島戦 6.1回2失点 / 91球",
          ],
          vsOpponent: "対阪神: 1試合 2.25",
        },
        away: {
          name: "才木浩人",
          team: "阪神",
          hand: "右投右打",
          season: { games: 3, era: "1.55", innings: "17.1", so: 19, whip: "0.98" },
          recentGames: [
            "4/11 巨人戦 6.2回1失点 / 8奪三振",
            "4/04 ヤクルト戦 6回2失点 / 7奪三振",
            "3/28 DeNA戦 4.2回0失点 / 4奪三振",
          ],
          vsOpponent: "対巨人: 2試合 1.80",
        },
      },
      watchpoints: [
        { title: "起用しやすい軸", text: "阪神上位打線の出塁と、巨人中軸の打点機会を取りにいきたいカードです。" },
        { title: "回避寄りの条件", text: "下位打線や途中出場リスクのある選手は、スタメン確定後まで待ちたいです。" },
        { title: "爆発待ち枠", text: "盗塁発生度が高めなので、近本のような機動力枠が一気に価値を上げる余地があります。" },
      ],
      headToHead: { season: "阪神 4勝 / 巨人 2勝", last5: "直近5試合: 阪神 3勝2敗", stadium: "東京ドーム: 2勝2敗" },
      recentMeetings: [
        { date: "4/12", score: "阪神 4 - 2 巨人", note: "近本2安打 / 才木7回1失点" },
        { date: "4/11", score: "巨人 5 - 3 阪神", note: "岡本が決勝打 / 大勢セーブ" },
        { date: "4/10", score: "阪神 6 - 1 巨人", note: "森下3打点 / 中継ぎ完封リレー" },
      ],
      relatedNews: ["巨人・田中将大が次回先発へ 調整順調", "阪神・近本が実戦復帰 スタメン濃厚"],
      broadcast: ["配信予定あり", "テレビ中継あり"],
      outlookBasis: "両軍とも上位打線の出塁率が高く、直近対戦でも走者を出してから得点につなげる場面が多いです。先発2人も試合を壊しにくいため、極端な乱戦より『打者中心で見やすい展開』になりやすいと見ています。",
      keyChecks: [
        "阪神は近本・森下のような上位打線を優先して見たいカードです。",
        "巨人は岡本の打点機会が作られやすく、中軸を1枚入れておきたいです。",
        "下位打線や出場が読みにくい選手は、スタメン確定後でも遅くありません。",
      ],
    },
    {
      home: "ヤクルト",
      away: "DeNA",
      venue: "神宮球場",
      weather: "曇り",
      time: "18:00",
      pitchers: "吉村貢司郎 vs 東克樹",
      status: "試合前",
      environment: ["投手やや有利", "安定重視向き", "先発注目"],
      profile: { score: 71, axes: { 得点期待度: 2, 長打発生度: 2, 盗塁発生度: 2, 先発投手影響度: 4, 試合展開の読みやすさ: 4, 変動リスク: 2 } },
      certainty: "予告先発確定 / 主力出場見込み高",
      trend: "東・牧の起用が安定して多い",
      outlook: "今後も投手寄りで判断しやすいカード",
      difficulty: "簡単",
      memo: "安定感を優先したい日に向くカードです。先発投手や中軸の無難な得点源を中心に組み、爆発狙いより堅実に積みにいきたい試合です。",
      headline: "先発比較の精度がそのまま編成精度に出やすい、読みやすいカード。",
      starters: {
        home: {
          name: "吉村貢司郎",
          team: "ヤクルト",
          hand: "右投右打",
          season: { games: 2, era: "2.95", innings: "12.2", so: 9, whip: "1.11" },
          recentGames: [
            "4/09 DeNA戦 6回2失点 / 92球",
            "4/02 巨人戦 6.2回2失点 / 101球",
          ],
          vsOpponent: "対DeNA: 1試合 3.00",
        },
        away: {
          name: "東克樹",
          team: "DeNA",
          hand: "左投左打",
          season: { games: 2, era: "1.74", innings: "12.0", so: 10, whip: "0.96" },
          recentGames: [
            "4/09 ヤクルト戦 7回1失点 / 99球",
            "4/02 阪神戦 5回1失点 / 84球",
          ],
          vsOpponent: "対ヤクルト: 2試合 2.10",
        },
      },
      watchpoints: [
        { title: "起用しやすい軸", text: "東を中心に、牧のような安定して打点を取れる野手を重ねやすい試合です。" },
        { title: "回避寄りの条件", text: "下位打線の一発待ち枠は優先度が落ちやすく、ベンチ待機の方が安全です。" },
        { title: "爆発待ち枠", text: "試合全体は静かでも、神宮らしい長打の単発爆発には一応注意したいです。" },
      ],
      headToHead: { season: "DeNA 3勝 / ヤクルト 2勝", last5: "直近5試合: DeNA 3勝2敗", stadium: "神宮球場: 1勝1敗" },
      recentMeetings: [
        { date: "4/09", score: "DeNA 3 - 1 ヤクルト", note: "東7回1失点 / 牧2打点" },
        { date: "4/08", score: "ヤクルト 2 - 1 DeNA", note: "接戦 / 救援勝負" },
        { date: "4/07", score: "DeNA 5 - 2 ヤクルト", note: "宮﨑が中押し打" },
      ],
      relatedNews: ["DeNA・東は安定感維持", "ヤクルトは村上の状態確認待ち"],
      broadcast: ["配信予定あり", "球場速報対応"],
      outlookBasis: "東のような安定型先発がしばらくローテで回る見込みで、DeNAは牧を中心に打点を計算しやすい形が続きそうです。ヤクルト側は主力の状態確認が必要で、今後数日も『投手寄りに読みやすい』カードが増えそうです。",
      keyChecks: [
        "東のような安定型先発を軸に据える日として見やすいです。",
        "打者は牧のような中軸を絞って使い、広く手を出しすぎない方が安定します。",
        "爆発狙いより、失敗しにくい先発メンバーを組みたいカードです。",
      ],
    },
    {
      home: "広島",
      away: "中日",
      venue: "マツダスタジアム",
      weather: "曇り/雨",
      time: "18:00",
      pitchers: "床田寛樹 vs 小笠原慎之介",
      status: "試合前",
      environment: ["投手戦寄り", "先発軸", "慎重起用"],
      profile: { score: 64, axes: { 得点期待度: 2, 長打発生度: 1, 盗塁発生度: 2, 先発投手影響度: 5, 試合展開の読みやすさ: 2, 変動リスク: 4 } },
      certainty: "予告先発確定 / スタメン変動注意",
      trend: "床田の起用人気上昇、打者は様子見傾向",
      outlook: "今後も先発投手中心で判断しやすいカード",
      difficulty: "難しい",
      memo: "先発投手を軸に見るべきカードです。野手は無理に広く取りに行かず、直前のスタメン確認後に最小限だけ触る慎重な組み方が向いています。",
      headline: "先発投手の出来で景色が変わる、慎重判断型のロースコア想定カード。",
      starters: {
        home: {
          name: "床田寛樹",
          team: "広島",
          hand: "左投左打",
          season: { games: 3, era: "1.80", innings: "20.0", so: 18, whip: "0.95" },
          recentGames: [
            "4/06 中日戦 7回無失点 / 101球",
            "3/31 巨人戦 6回1失点 / 94球",
            "3/24 阪神戦 7回2失点 / 98球",
          ],
          vsOpponent: "対中日: 2試合 1.50",
        },
        away: {
          name: "小笠原慎之介",
          team: "中日",
          hand: "左投左打",
          season: { games: 2, era: "2.88", innings: "12.1", so: 9, whip: "1.14" },
          recentGames: [
            "4/05 広島戦 6回2失点 / 97球",
            "3/29 DeNA戦 6.1回2失点 / 95球",
          ],
          vsOpponent: "対広島: 1試合 2.70",
        },
      },
      watchpoints: [
        { title: "起用しやすい軸", text: "床田の投球回と奪三振を軸に、最小限の打者で固める形が向いています。" },
        { title: "回避寄りの条件", text: "両軍の下位打線は打席期待が弱く、先発起用を急がなくてもよい枠です。" },
        { title: "爆発待ち枠", text: "一点勝負の試合でも、終盤の代打や一発で流れが変わるリスクは残ります。" },
      ],
      headToHead: { season: "広島 2勝 / 中日 2勝", last5: "直近5試合: 2勝2敗1分", stadium: "マツダスタジアム: 広島 1勝1敗" },
      recentMeetings: [
        { date: "4/06", score: "広島 2 - 1 中日", note: "床田7回1失点 / 接戦" },
        { date: "4/05", score: "中日 3 - 2 広島", note: "小笠原6回2失点" },
        { date: "4/04", score: "広島 1 - 1 中日", note: "延長引き分け" },
      ],
      relatedNews: ["広島、予告先発は床田", "中日はスタメン変更の可能性あり"],
      broadcast: ["配信予定あり", "ラジオ速報対応"],
      outlookBasis: "床田・小笠原のように試合を作れる先発が並ぶため、今後数日もロースコア寄りのカードが続くと見やすいです。一方で両軍ともスタメンの入れ替えがあり得るため、野手は直前確認が必要という意味で『慎重寄り』です。",
      keyChecks: [
        "まずは床田のような先発投手を軸に考えたいカードです。",
        "野手は広く拾わず、上位打線か本当に必要な1〜2人に絞るのが安全です。",
        "スタメンが読みにくい選手は、試合開始直前まで待つ判断が向いています。",
      ],
    },
    {
      home: "ソフトバンク",
      away: "日本ハム",
      venue: "みずほPayPayドーム",
      weather: "屋内",
      time: "18:30",
      pitchers: "有原航平 vs 伊藤大海",
      status: "試合前",
      environment: ["長打期待", "打点狙い", "人気カード"],
      profile: { score: 88, axes: { 得点期待度: 5, 長打発生度: 5, 盗塁発生度: 2, 先発投手影響度: 2, 試合展開の読みやすさ: 4, 変動リスク: 2 } },
      certainty: "予告先発確定 / 主力打者の出場見込み高",
      trend: "山川・万波の起用が伸びやすいカード",
      outlook: "今後も長打枠の候補として見やすいカード",
      difficulty: "簡単",
      memo: "長打と打点を取りに行く攻撃型の編成向きです。中軸打者を厚めに入れて、爆発力を取りにいく日にしたいカードです。",
      headline: "長打と打点の天井を取りにいく、今日もっとも派手な攻撃型カード。",
      starters: {
        home: {
          name: "有原航平",
          team: "ソフトバンク",
          hand: "右投右打",
          season: { games: 2, era: "2.75", innings: "13.0", so: 11, whip: "1.02" },
          recentGames: [
            "4/12 日本ハム戦 7回2失点 / 98球",
            "4/05 楽天戦 6回1失点 / 91球",
          ],
          vsOpponent: "対日本ハム: 1試合 2.60",
        },
        away: {
          name: "伊藤大海",
          team: "日本ハム",
          hand: "右投右打",
          season: { games: 3, era: "2.61", innings: "20.2", so: 31, whip: "0.97" },
          recentGames: [
            "4/12 ソフトバンク戦 8回1失点 / 10奪三振",
            "4/05 ロッテ戦 7回2失点 / 9奪三振",
            "3/29 楽天戦 5.2回1失点 / 5奪三振",
          ],
          vsOpponent: "対ソフトバンク: 2試合 2.35",
        },
      },
      watchpoints: [
        { title: "起用しやすい軸", text: "山川・万波のような中軸長打枠を中心に、打点期待で積みにいきたいです。" },
        { title: "回避寄りの条件", text: "下位打線や守備固め寄りの野手は、長打戦想定では優先度が下がりやすいです。" },
        { title: "爆発待ち枠", text: "中盤以降に一気に試合が動きやすく、代打や終盤の一打で評価が跳ねる可能性があります。" },
      ],
      headToHead: { season: "ソフトバンク 3勝 / 日本ハム 3勝", last5: "直近5試合: ソフトバンク 3勝2敗", stadium: "みずほPayPayドーム: ソフトバンク 2勝1敗" },
      recentMeetings: [
        { date: "4/13", score: "ソフトバンク 6 - 4 日本ハム", note: "山川2ラン / 終盤に逆転" },
        { date: "4/12", score: "日本ハム 5 - 2 ソフトバンク", note: "万波3打点 / 伊藤7回2失点" },
        { date: "4/11", score: "ソフトバンク 7 - 3 日本ハム", note: "栗原・山川で5打点" },
      ],
      relatedNews: ["ソフトバンク・山川が4戦連発 好調キープ", "伊藤大海は奪三振ランキング首位"],
      broadcast: ["配信予定あり", "テレビ中継あり"],
    },
  ];

  const featuredPlayers = [
    {
      name: "近本 光司",
      team: "阪神",
      pos: "OF",
      reason: "直近5試合で高出塁。相手先発との相性も良好。",
    },
    {
      name: "山川 穂高",
      team: "ソフトバンク",
      pos: "1B",
      reason: "長打率上昇中。今日のカードは打点期待が高い。",
    },
    {
      name: "床田 寛樹",
      team: "広島",
      pos: "SP",
      reason: "イニング期待値が高く、安定した奪三振を見込める。",
    },
  ];

  const riskyPlayers = [
    {
      name: "村上 宗隆",
      team: "ヤクルト",
      pos: "3B",
      reason: "直近打率が低め。相手先発との相性に注意。",
    },
    {
      name: "柳 裕也",
      team: "中日",
      pos: "SP",
      reason: "球数増加傾向。長い回を投げ切れないリスクあり。",
    },
    {
      name: "筒香 嘉智",
      team: "DeNA",
      pos: "OF",
      reason: "出場見込みはあるが、最近の打席内容が不安定。",
    },
  ];

  const leaders = [
    { label: "本塁打", player: "山川 穂高", value: "8" },
    { label: "打点", player: "岡本 和真", value: "24" },
    { label: "盗塁", player: "近本 光司", value: "7" },
    { label: "奪三振", player: "伊藤 大海", value: "31" },
  ];

  const rankingPageData = {
    central: {
      label: "セントラル・リーグ",
      battingTitle: "個人打撃成績（規定打席以上）",
      pitchingTitle: "個人投手成績（規定投球回以上）",
      batting: {
        avg: {
          title: "打率",
          columns: ["順位", "選手", "打率", "試合", "本塁打", "打点", "盗塁", "OPS"],
          rows: [
            { rank: 1, player: "近本 光司", team: "阪神", avg: ".321", games: 12, hr: 1, rbi: 5, sb: 4, ops: ".812" },
            { rank: 2, player: "岡本 和真", team: "巨人", avg: ".298", games: 12, hr: 4, rbi: 12, sb: 0, ops: ".948" },
            { rank: 3, player: "岡林 勇希", team: "中日", avg: ".291", games: 12, hr: 0, rbi: 4, sb: 3, ops: ".744" },
            { rank: 4, player: "牧 秀悟", team: "DeNA", avg: ".286", games: 11, hr: 1, rbi: 4, sb: 1, ops: ".791" },
            { rank: 5, player: "小園 海斗", team: "広島", avg: ".280", games: 11, hr: 0, rbi: 3, sb: 2, ops: ".702" },
          ],
        },
        hr: {
          title: "本塁打",
          columns: ["順位", "選手", "本塁打", "試合", "打率", "打点", "盗塁", "OPS"],
          rows: [
            { rank: 1, player: "森下 翔太", team: "阪神", hr: 5, games: 13, avg: ".318", rbi: 11, sb: 1, ops: ".943" },
            { rank: 2, player: "岡本 和真", team: "巨人", hr: 4, games: 12, avg: ".298", rbi: 12, sb: 0, ops: ".948" },
            { rank: 3, player: "村上 宗隆", team: "ヤクルト", hr: 2, games: 10, avg: ".214", rbi: 6, sb: 0, ops: ".701" },
            { rank: 3, player: "筒香 嘉智", team: "DeNA", hr: 2, games: 9, avg: ".244", rbi: 5, sb: 0, ops: ".730" },
            { rank: 5, player: "細川 成也", team: "中日", hr: 2, games: 12, avg: ".270", rbi: 7, sb: 0, ops: ".809" },
          ],
        },
        rbi: {
          title: "打点",
          columns: ["順位", "選手", "打点", "試合", "打率", "本塁打", "盗塁", "OPS"],
          rows: [
            { rank: 1, player: "岡本 和真", team: "巨人", rbi: 24, games: 12, avg: ".298", hr: 4, sb: 0, ops: ".948" },
            { rank: 2, player: "森下 翔太", team: "阪神", rbi: 11, games: 13, avg: ".318", hr: 5, sb: 1, ops: ".943" },
            { rank: 3, player: "佐藤 輝明", team: "阪神", rbi: 9, games: 13, avg: ".360", hr: 1, sb: 1, ops: ".960" },
            { rank: 4, player: "細川 成也", team: "中日", rbi: 8, games: 12, avg: ".364", hr: 2, sb: 0, ops: ".999" },
            { rank: 5, player: "村上 宗隆", team: "ヤクルト", rbi: 6, games: 10, avg: ".214", hr: 2, sb: 0, ops: ".701" },
          ],
        },
        sb: {
          title: "盗塁",
          columns: ["順位", "選手", "盗塁", "試合", "打率", "本塁打", "打点", "OPS"],
          rows: [
            { rank: 1, player: "近本 光司", team: "阪神", sb: 7, games: 12, avg: ".321", hr: 1, rbi: 5, ops: ".812" },
            { rank: 2, player: "岡林 勇希", team: "中日", sb: 4, games: 12, avg: ".291", hr: 0, rbi: 4, ops: ".744" },
            { rank: 3, player: "福永 裕基", team: "中日", sb: 4, games: 12, avg: ".356", hr: 1, rbi: 5, ops: ".886" },
            { rank: 4, player: "小園 海斗", team: "広島", sb: 2, games: 11, avg: ".280", hr: 0, rbi: 3, ops: ".702" },
            { rank: 5, player: "牧 秀悟", team: "DeNA", sb: 1, games: 11, avg: ".286", hr: 1, rbi: 4, ops: ".791" },
          ],
        },
      },
      pitching: {
        era: {
          title: "防御率",
          columns: ["順位", "投手", "防御率", "登板", "勝", "敗", "投球回", "奪三振"],
          rows: [
            { rank: 1, player: "才木 浩人", team: "阪神", era: "1.55", games: 3, win: 2, lose: 0, innings: "17.1", so: 19 },
            { rank: 2, player: "東 克樹", team: "DeNA", era: "1.74", games: 2, win: 1, lose: 0, innings: "12.0", so: 10 },
            { rank: 3, player: "床田 寛樹", team: "広島", era: "1.80", games: 3, win: 2, lose: 0, innings: "20.0", so: 18 },
            { rank: 4, player: "柳 裕也", team: "中日", era: "3.86", games: 2, win: 0, lose: 1, innings: "14.0", so: 10 },
            { rank: 5, player: "小川 泰弘", team: "ヤクルト", era: "4.05", games: 2, win: 1, lose: 1, innings: "13.1", so: 9 },
          ],
        },
        wins: {
          title: "勝利",
          columns: ["順位", "投手", "勝利", "登板", "敗", "防御率", "投球回", "奪三振"],
          rows: [
            { rank: 1, player: "床田 寛樹", team: "広島", win: 2, games: 3, lose: 0, era: "1.80", innings: "20.0", so: 18 },
            { rank: 1, player: "才木 浩人", team: "阪神", win: 2, games: 3, lose: 0, era: "1.55", innings: "17.1", so: 19 },
            { rank: 3, player: "東 克樹", team: "DeNA", win: 1, games: 2, lose: 0, era: "1.74", innings: "12.0", so: 10 },
            { rank: 3, player: "小川 泰弘", team: "ヤクルト", win: 1, games: 2, lose: 1, era: "4.05", innings: "13.1", so: 9 },
            { rank: 5, player: "大勢", team: "巨人", win: 1, games: 6, lose: 0, era: "0.00", innings: "6.0", so: 8 },
          ],
        },
        so: {
          title: "奪三振",
          columns: ["順位", "投手", "奪三振", "登板", "勝", "敗", "防御率", "投球回"],
          rows: [
            { rank: 1, player: "才木 浩人", team: "阪神", so: 19, games: 3, win: 2, lose: 0, era: "1.55", innings: "17.1" },
            { rank: 2, player: "床田 寛樹", team: "広島", so: 18, games: 3, win: 2, lose: 0, era: "1.80", innings: "20.0" },
            { rank: 3, player: "山﨑 伊織", team: "巨人", so: 15, games: 2, win: 1, lose: 0, era: "2.48", innings: "14.2" },
            { rank: 4, player: "柳 裕也", team: "中日", so: 10, games: 2, win: 0, lose: 1, era: "3.86", innings: "14.0" },
            { rank: 5, player: "東 克樹", team: "DeNA", so: 10, games: 2, win: 1, lose: 0, era: "1.74", innings: "12.0" },
          ],
        },
        saves: {
          title: "セーブ",
          columns: ["順位", "投手", "セーブ", "登板", "勝", "敗", "防御率", "投球回"],
          rows: [
            { rank: 1, player: "岩崎 優", team: "阪神", saves: 5, games: 6, win: 0, lose: 0, era: "0.00", innings: "6.0" },
            { rank: 2, player: "山﨑 康晃", team: "DeNA", saves: 4, games: 5, win: 0, lose: 0, era: "1.80", innings: "5.0" },
            { rank: 3, player: "大勢", team: "巨人", saves: 3, games: 6, win: 1, lose: 0, era: "0.00", innings: "6.0" },
            { rank: 4, player: "清水 昇", team: "ヤクルト", saves: 2, games: 6, win: 0, lose: 1, era: "2.70", innings: "6.2" },
            { rank: 5, player: "松山 晋也", team: "中日", saves: 2, games: 5, win: 0, lose: 0, era: "1.93", innings: "4.2" },
          ],
        },
      },
    },
    pacific: {
      label: "パシフィック・リーグ",
      battingTitle: "個人打撃成績（規定打席以上）",
      pitchingTitle: "個人投手成績（規定投球回以上）",
      batting: {
        avg: {
          title: "打率",
          columns: ["順位", "選手", "打率", "試合", "本塁打", "打点", "盗塁", "OPS"],
          rows: [
            { rank: 1, player: "辰己 涼介", team: "楽天", avg: ".395", games: 11, hr: 0, rbi: 1, sb: 1, ops: ".477" },
            { rank: 2, player: "西川 龍馬", team: "オリックス", avg: ".362", games: 12, hr: 1, rbi: 5, sb: 1, ops: ".388" },
            { rank: 3, player: "栗原 陵矢", team: "ソフトバンク", avg: ".333", games: 12, hr: 2, rbi: 7, sb: 0, ops: ".404" },
            { rank: 4, player: "太田 椋", team: "オリックス", avg: ".333", games: 12, hr: 1, rbi: 7, sb: 0, ops: ".440" },
            { rank: 5, player: "万波 中正", team: "日本ハム", avg: ".326", games: 13, hr: 3, rbi: 8, sb: 0, ops: ".911" },
          ],
        },
        hr: {
          title: "本塁打",
          columns: ["順位", "選手", "本塁打", "試合", "打率", "打点", "盗塁", "OPS"],
          rows: [
            { rank: 1, player: "山川 穂高", team: "ソフトバンク", hr: 8, games: 11, avg: ".282", rbi: 13, sb: 0, ops: ".981" },
            { rank: 2, player: "万波 中正", team: "日本ハム", hr: 3, games: 13, avg: ".326", rbi: 8, sb: 0, ops: ".911" },
            { rank: 3, player: "栗原 陵矢", team: "ソフトバンク", hr: 2, games: 12, avg: ".333", rbi: 7, sb: 0, ops: ".404" },
            { rank: 4, player: "浅村 栄斗", team: "楽天", hr: 2, games: 11, avg: ".255", rbi: 6, sb: 0, ops: ".798" },
            { rank: 5, player: "杉本 裕太郎", team: "オリックス", hr: 2, games: 10, avg: ".244", rbi: 5, sb: 0, ops: ".744" },
          ],
        },
        rbi: {
          title: "打点",
          columns: ["順位", "選手", "打点", "試合", "打率", "本塁打", "盗塁", "OPS"],
          rows: [
            { rank: 1, player: "山川 穂高", team: "ソフトバンク", rbi: 13, games: 11, avg: ".282", hr: 8, sb: 0, ops: ".981" },
            { rank: 2, player: "万波 中正", team: "日本ハム", rbi: 8, games: 13, avg: ".326", hr: 3, sb: 0, ops: ".911" },
            { rank: 3, player: "栗原 陵矢", team: "ソフトバンク", rbi: 7, games: 12, avg: ".333", hr: 2, sb: 0, ops: ".404" },
            { rank: 4, player: "太田 椋", team: "オリックス", rbi: 7, games: 12, avg: ".333", hr: 1, sb: 0, ops: ".440" },
            { rank: 5, player: "寺地 隆成", team: "ロッテ", rbi: 7, games: 13, avg: ".326", hr: 1, sb: 0, ops: ".365" },
          ],
        },
        sb: {
          title: "盗塁",
          columns: ["順位", "選手", "盗塁", "試合", "打率", "本塁打", "打点", "OPS"],
          rows: [
            { rank: 1, player: "周東 佑京", team: "ソフトバンク", sb: 5, games: 12, avg: ".301", hr: 0, rbi: 3, ops: ".776" },
            { rank: 2, player: "辰己 涼介", team: "楽天", sb: 1, games: 11, avg: ".395", hr: 0, rbi: 1, ops: ".477" },
            { rank: 3, player: "西川 龍馬", team: "オリックス", sb: 1, games: 12, avg: ".362", hr: 1, rbi: 5, ops: ".388" },
            { rank: 4, player: "紅林 弘太郎", team: "オリックス", sb: 1, games: 12, avg: ".280", hr: 0, rbi: 3, ops: ".705" },
            { rank: 5, player: "藤原 恭大", team: "ロッテ", sb: 1, games: 10, avg: ".271", hr: 0, rbi: 2, ops: ".691" },
          ],
        },
      },
      pitching: {
        era: {
          title: "防御率",
          columns: ["順位", "投手", "防御率", "登板", "勝", "敗", "投球回", "奪三振"],
          rows: [
            { rank: 1, player: "伊藤 大海", team: "日本ハム", era: "2.61", games: 3, win: 1, lose: 1, innings: "20.2", so: 24 },
            { rank: 2, player: "有原 航平", team: "ソフトバンク", era: "2.75", games: 2, win: 1, lose: 0, innings: "13.0", so: 11 },
            { rank: 3, player: "宮城 大弥", team: "オリックス", era: "2.84", games: 2, win: 1, lose: 1, innings: "12.2", so: 12 },
            { rank: 4, player: "今井 達也", team: "西武", era: "3.00", games: 2, win: 1, lose: 1, innings: "15.0", so: 17 },
            { rank: 5, player: "岸 孝之", team: "楽天", era: "3.18", games: 2, win: 1, lose: 0, innings: "11.1", so: 8 },
          ],
        },
        wins: {
          title: "勝利",
          columns: ["順位", "投手", "勝利", "登板", "敗", "防御率", "投球回", "奪三振"],
          rows: [
            { rank: 1, player: "有原 航平", team: "ソフトバンク", win: 1, games: 2, lose: 0, era: "2.75", innings: "13.0", so: 11 },
            { rank: 1, player: "伊藤 大海", team: "日本ハム", win: 1, games: 3, lose: 1, era: "2.61", innings: "20.2", so: 24 },
            { rank: 1, player: "宮城 大弥", team: "オリックス", win: 1, games: 2, lose: 1, era: "2.84", innings: "12.2", so: 12 },
            { rank: 1, player: "今井 達也", team: "西武", win: 1, games: 2, lose: 1, era: "3.00", innings: "15.0", so: 17 },
            { rank: 1, player: "岸 孝之", team: "楽天", win: 1, games: 2, lose: 0, era: "3.18", innings: "11.1", so: 8 },
          ],
        },
        so: {
          title: "奪三振",
          columns: ["順位", "投手", "奪三振", "登板", "勝", "敗", "防御率", "投球回"],
          rows: [
            { rank: 1, player: "伊藤 大海", team: "日本ハム", so: 31, games: 3, win: 1, lose: 1, era: "2.61", innings: "20.2" },
            { rank: 2, player: "今井 達也", team: "西武", so: 17, games: 2, win: 1, lose: 1, era: "3.00", innings: "15.0" },
            { rank: 3, player: "宮城 大弥", team: "オリックス", so: 12, games: 2, win: 1, lose: 1, era: "2.84", innings: "12.2" },
            { rank: 4, player: "有原 航平", team: "ソフトバンク", so: 11, games: 2, win: 1, lose: 0, era: "2.75", innings: "13.0" },
            { rank: 5, player: "岸 孝之", team: "楽天", so: 8, games: 2, win: 1, lose: 0, era: "3.18", innings: "11.1" },
          ],
        },
        saves: {
          title: "セーブ",
          columns: ["順位", "投手", "セーブ", "登板", "勝", "敗", "防御率", "投球回"],
          rows: [
            { rank: 1, player: "益田 直也", team: "ロッテ", saves: 5, games: 6, win: 0, lose: 0, era: "1.50", innings: "6.0" },
            { rank: 2, player: "平良 海馬", team: "西武", saves: 4, games: 5, win: 0, lose: 0, era: "0.00", innings: "5.0" },
            { rank: 3, player: "オスナ", team: "ソフトバンク", saves: 3, games: 5, win: 0, lose: 1, era: "1.80", innings: "5.0" },
            { rank: 4, player: "則本 昂大", team: "楽天", saves: 2, games: 4, win: 0, lose: 0, era: "2.25", innings: "4.0" },
            { rank: 5, player: "マチャド", team: "オリックス", saves: 2, games: 5, win: 0, lose: 0, era: "1.93", innings: "4.2" },
          ],
        },
      },
    },
  };

  const standings = {
    central: [
      { team: "阪神", win: 12, lose: 6, draw: 1, gb: "-" },
      { team: "巨人", win: 11, lose: 7, draw: 1, gb: "1.0" },
      { team: "DeNA", win: 10, lose: 8, draw: 1, gb: "2.0" },
      { team: "広島", win: 9, lose: 9, draw: 1, gb: "3.0" },
      { team: "ヤクルト", win: 7, lose: 11, draw: 1, gb: "5.0" },
      { team: "中日", win: 6, lose: 12, draw: 1, gb: "6.0" },
    ],
    pacific: [
      { team: "ソフトバンク", win: 13, lose: 5, draw: 0, gb: "-" },
      { team: "日本ハム", win: 11, lose: 7, draw: 0, gb: "2.0" },
      { team: "ロッテ", win: 10, lose: 8, draw: 0, gb: "3.0" },
      { team: "楽天", win: 9, lose: 9, draw: 0, gb: "4.0" },
      { team: "オリックス", win: 8, lose: 10, draw: 0, gb: "5.0" },
      { team: "西武", win: 6, lose: 12, draw: 0, gb: "7.0" },
    ],
  };

  const teamDirectory = {
    central: [
      { short: "阪神", name: "阪神タイガース", manager: "藤川 球児" },
      { short: "DeNA", name: "横浜DeNAベイスターズ", manager: "三浦 大輔" },
      { short: "巨人", name: "読売ジャイアンツ", manager: "阿部 慎之助" },
      { short: "中日", name: "中日ドラゴンズ", manager: "井上 一樹" },
      { short: "広島", name: "広島東洋カープ", manager: "新井 貴浩" },
      { short: "ヤクルト", name: "東京ヤクルトスワローズ", manager: "高津 臣吾" },
    ],
    pacific: [
      { short: "ソフトバンク", name: "福岡ソフトバンクホークス", manager: "小久保 裕紀" },
      { short: "日本ハム", name: "北海道日本ハムファイターズ", manager: "新庄 剛志" },
      { short: "オリックス", name: "オリックス・バファローズ", manager: "岸田 護" },
      { short: "楽天", name: "東北楽天ゴールデンイーグルス", manager: "三木 肇" },
      { short: "西武", name: "埼玉西武ライオンズ", manager: "西口 文也" },
      { short: "ロッテ", name: "千葉ロッテマリーンズ", manager: "吉井 理人" },
    ],
  };

  const teamRosterData = {
    阪神: {
      manager: { number: "22", name: "藤川 球児", birthday: "1980.07.21" },
      pitchers: [
        { number: "35", name: "才木 浩人", role: "先発" },
        { number: "13", name: "岩崎 優", role: "中継ぎ" },
      ],
      catchers: [
        { number: "12", name: "坂本 誠志郎", role: "捕手" },
        { number: "39", name: "榮枝 裕貴", role: "捕手" },
      ],
      infielders: [
        { number: "7", name: "中野 拓夢", role: "内野手" },
        { number: "8", name: "佐藤 輝明", role: "内野手" },
      ],
      outfielders: [
        { number: "5", name: "近本 光司", role: "外野手" },
        { number: "1", name: "森下 翔太", role: "外野手" },
      ],
    },
    DeNA: {
      manager: { number: "81", name: "三浦 大輔", birthday: "1973.12.25" },
      pitchers: [
        { number: "11", name: "東 克樹", role: "先発" },
        { number: "19", name: "山﨑 康晃", role: "救援" },
      ],
      catchers: [{ number: "10", name: "戸柱 恭孝", role: "捕手" }],
      infielders: [
        { number: "2", name: "牧 秀悟", role: "内野手" },
        { number: "51", name: "宮﨑 敏郎", role: "内野手" },
      ],
      outfielders: [{ number: "25", name: "筒香 嘉智", role: "外野手" }],
    },
    巨人: {
      manager: { number: "83", name: "阿部 慎之助", birthday: "1979.03.20" },
      pitchers: [{ number: "15", name: "大勢", role: "救援" }],
      catchers: [{ number: "10", name: "甲斐 拓也", role: "捕手" }],
      infielders: [
        { number: "25", name: "岡本 和真", role: "内野手" },
        { number: "2", name: "吉川 尚輝", role: "内野手" },
      ],
      outfielders: [{ number: "42", name: "ヘルナンデス", role: "外野手" }],
    },
    中日: {
      manager: { number: "88", name: "井上 一樹", birthday: "1971.07.25" },
      pitchers: [{ number: "17", name: "柳 裕也", role: "先発" }],
      catchers: [{ number: "35", name: "木下 拓哉", role: "捕手" }],
      infielders: [{ number: "1", name: "村松 開人", role: "内野手" }],
      outfielders: [{ number: "1", name: "岡林 勇希", role: "外野手" }],
    },
    広島: {
      manager: { number: "25", name: "新井 貴浩", birthday: "1977.01.30" },
      pitchers: [{ number: "28", name: "床田 寛樹", role: "先発" }],
      catchers: [{ number: "31", name: "坂倉 将吾", role: "捕手" }],
      infielders: [{ number: "51", name: "小園 海斗", role: "内野手" }],
      outfielders: [{ number: "9", name: "秋山 翔吾", role: "外野手" }],
    },
    ヤクルト: {
      manager: { number: "22", name: "高津 臣吾", birthday: "1968.11.25" },
      pitchers: [{ number: "29", name: "小川 泰弘", role: "先発" }],
      catchers: [{ number: "27", name: "中村 悠平", role: "捕手" }],
      infielders: [
        { number: "55", name: "村上 宗隆", role: "内野手" },
        { number: "7", name: "長岡 秀樹", role: "内野手" },
      ],
      outfielders: [{ number: "4", name: "丸山 和郁", role: "外野手" }],
    },
    ソフトバンク: {
      manager: { number: "90", name: "小久保 裕紀", birthday: "1971.10.08" },
      pitchers: [{ number: "17", name: "有原 航平", role: "先発" }],
      catchers: [{ number: "62", name: "海野 隆司", role: "捕手" }],
      infielders: [{ number: "25", name: "山川 穂高", role: "内野手" }],
      outfielders: [{ number: "23", name: "周東 佑京", role: "外野手" }],
    },
    日本ハム: {
      manager: { number: "1", name: "新庄 剛志", birthday: "1972.01.28" },
      pitchers: [{ number: "17", name: "伊藤 大海", role: "先発" }],
      catchers: [{ number: "30", name: "伏見 寅威", role: "捕手" }],
      infielders: [{ number: "21", name: "清宮 幸太郎", role: "内野手" }],
      outfielders: [{ number: "66", name: "万波 中正", role: "外野手" }],
    },
    オリックス: {
      manager: { number: "81", name: "岸田 護", birthday: "1981.05.10" },
      pitchers: [{ number: "18", name: "宮城 大弥", role: "先発" }],
      catchers: [{ number: "4", name: "森 友哉", role: "捕手" }],
      infielders: [{ number: "24", name: "紅林 弘太郎", role: "内野手" }],
      outfielders: [{ number: "99", name: "杉本 裕太郎", role: "外野手" }],
    },
    楽天: {
      manager: { number: "88", name: "三木 肇", birthday: "1977.04.25" },
      pitchers: [{ number: "11", name: "岸 孝之", role: "先発" }],
      catchers: [{ number: "44", name: "太田 光", role: "捕手" }],
      infielders: [{ number: "3", name: "浅村 栄斗", role: "内野手" }],
      outfielders: [{ number: "8", name: "辰己 涼介", role: "外野手" }],
    },
    西武: {
      manager: { number: "74", name: "西口 文也", birthday: "1972.09.26" },
      pitchers: [{ number: "19", name: "今井 達也", role: "先発" }],
      catchers: [{ number: "10", name: "古賀 悠斗", role: "捕手" }],
      infielders: [{ number: "6", name: "源田 壮亮", role: "内野手" }],
      outfielders: [{ number: "63", name: "長谷川 信哉", role: "外野手" }],
    },
    ロッテ: {
      manager: { number: "21", name: "吉井 理人", birthday: "1965.04.20" },
      pitchers: [{ number: "17", name: "佐々木 朗希", role: "先発候補" }],
      catchers: [{ number: "2", name: "佐藤 都志也", role: "捕手" }],
      infielders: [{ number: "7", name: "藤岡 裕大", role: "内野手" }],
      outfielders: [{ number: "1", name: "藤原 恭大", role: "外野手" }],
    },
  };

  const playerProfileData = {
    "近本 光司": {
      team: "阪神", number: "5", kana: "ちかもと・こうじ", position: "外野手", handed: "右投左打", hw: "171cm / 71kg", birthday: "1994年11月9日", career: "社高 - 関西学院大 - 大阪ガス", draft: "2018年ドラフト1位",
      batting: [
        { year: "2026", team: "阪神", games: 12, avg: ".321", hr: 1, rbi: 5, sb: 4, ops: ".812", pa: 56, ab: 49, hits: 16, doubles: 3, triples: 1, tb: 22, runs: 8, k: 7, bb: 5, hbp: 1, obp: ".389", slg: ".423" },
        { year: "2025", team: "阪神", games: 143, avg: ".289", hr: 7, rbi: 38, sb: 24, ops: ".742", pa: 618, ab: 562, hits: 162, doubles: 28, triples: 4, tb: 219, runs: 81, k: 92, bb: 42, hbp: 3, obp: ".337", slg: ".390" },
      ],
    },
    "山川 穂高": {
      team: "ソフトバンク", number: "25", kana: "やまかわ・ほたか", position: "内野手", handed: "右投右打", hw: "176cm / 103kg", birthday: "1991年11月23日", career: "中部商高 - 富士大", draft: "2013年ドラフト2位",
      batting: [
        { year: "2026", team: "ソフトバンク", games: 11, avg: ".282", hr: 5, rbi: 13, sb: 0, ops: ".981", pa: 48, ab: 39, hits: 11, doubles: 2, triples: 0, tb: 25, runs: 7, k: 11, bb: 4, hbp: 0, obp: ".356", slg: ".625" },
        { year: "2025", team: "ソフトバンク", games: 132, avg: ".259", hr: 32, rbi: 91, sb: 0, ops: ".874", pa: 560, ab: 498, hits: 129, doubles: 24, triples: 1, tb: 251, runs: 68, k: 121, bb: 47, hbp: 4, obp: ".336", slg: ".504" },
      ],
    },
    "床田 寛樹": {
      team: "広島", number: "28", kana: "とこだ・ひろき", position: "投手", handed: "左投左打", hw: "181cm / 86kg", birthday: "1995年3月1日", career: "箕島高 - 中部学院大", draft: "2016年ドラフト3位",
      pitching: [
        { year: "2026", team: "広島", games: 3, win: 2, lose: 0, era: "1.80", innings: "20.0", so: 18, whip: "0.95" },
        { year: "2025", team: "広島", games: 24, win: 11, lose: 7, era: "2.54", innings: "163.1", so: 121, whip: "1.07" },
      ],
      batting: [{ year: "2026", team: "広島", games: 3, avg: ".167", hr: 0, rbi: 0, sb: 0, ops: ".333", pa: 7, ab: 6, hits: 1, doubles: 0, triples: 0, tb: 1, runs: 0, k: 2, bb: 0, hbp: 0, obp: ".167", slg: ".167" }],
    },
    "村上 宗隆": {
      team: "ヤクルト", number: "55", kana: "むらかみ・むねたか", position: "内野手", handed: "右投左打", hw: "188cm / 97kg", birthday: "2000年2月2日", career: "九州学院高", draft: "2017年ドラフト1位",
      batting: [
        { year: "2026", team: "ヤクルト", games: 10, avg: ".214", hr: 2, rbi: 6, sb: 0, ops: ".701", pa: 45, ab: 42, hits: 9, doubles: 1, triples: 0, tb: 14, runs: 5, k: 10, bb: 7, hbp: 1, obp: ".333", slg: ".368" },
        { year: "2025", team: "ヤクルト", games: 136, avg: ".270", hr: 31, rbi: 87, sb: 5, ops: ".910", pa: 593, ab: 512, hits: 138, doubles: 24, triples: 0, tb: 255, runs: 78, k: 129, bb: 74, hbp: 5, obp: ".363", slg: ".547" },
      ],
    },
    "柳 裕也": {
      team: "中日", number: "17", kana: "やなぎ・ゆうや", position: "投手", handed: "右投右打", hw: "180cm / 80kg", birthday: "1994年4月22日", career: "横浜高 - 明治大", draft: "2016年ドラフト1位",
      pitching: [
        { year: "2026", team: "中日", games: 2, win: 0, lose: 1, era: "3.86", innings: "14.0", so: 10, whip: "1.29" },
        { year: "2025", team: "中日", games: 23, win: 8, lose: 9, era: "2.98", innings: "151.0", so: 118, whip: "1.13" },
      ],
      batting: [{ year: "2026", team: "中日", games: 2, avg: ".000", hr: 0, rbi: 0, sb: 0, ops: ".000", pa: 5, ab: 5, hits: 0, doubles: 0, triples: 0, tb: 0, runs: 0, k: 3, bb: 0, hbp: 0, obp: ".000", slg: ".000" }],
    },
    "岡本 和真": { team: "巨人", number: "25", kana: "おかもと・かずま", position: "内野手", handed: "右投右打", hw: "186cm / 100kg", birthday: "1996年6月30日", career: "智辯学園高", draft: "2014年ドラフト1位", batting: [{ year: "2026", team: "巨人", games: 12, avg: ".298", hr: 4, rbi: 12, sb: 0, ops: ".948", pa: 53, ab: 47, hits: 14, doubles: 3, triples: 0, tb: 24, runs: 9, k: 8, bb: 5, hbp: 2, obp: ".377", slg: ".571" }] },
    "伊藤 大海": { team: "日本ハム", number: "17", kana: "いとう・ひろみ", position: "投手", handed: "右投右打", hw: "176cm / 84kg", birthday: "1997年8月31日", career: "駒大苫小牧高 - 苫小牧駒澤大 - 日本製紙石巻", draft: "2020年ドラフト1位", pitching: [{ year: "2026", team: "日本ハム", games: 3, win: 1, lose: 1, era: "2.61", innings: "20.2", so: 24, whip: "0.97" }], batting: [{ year: "2026", team: "日本ハム", games: 3, avg: ".125", hr: 0, rbi: 1, sb: 0, ops: ".250", pa: 8, ab: 8, hits: 1, doubles: 0, triples: 0, tb: 1, runs: 0, k: 4, bb: 0, hbp: 0, obp: ".125", slg: ".125" }] },
  };

  const advancedPlayerData = {
    "近本 光司": {
      hitter: {
        summary: [
          { label: "打率", value: ".321", accent: false },
          { label: "出塁率", value: ".389", accent: false },
          { label: "長打率", value: ".423", accent: false },
          { label: "OPS", value: ".812", accent: true },
          { label: "得点圏", value: ".308", accent: false },
          { label: "盗塁", value: "4", accent: false },
        ],
        splits: [
          { label: "対左投手", value: ".286 / OPS .744", note: "変化球対応は安定。長打より出塁寄り。" },
          { label: "対右投手", value: ".338 / OPS .846", note: "上位打線の起点として期待しやすい。" },
          { label: "得点圏", value: ".308", note: "走者ありでも大崩れしにくいタイプ。" },
          { label: "ホーム", value: ".333 / OPS .830", note: "本拠地では出塁率がやや高い想定。" },
        ],
        recentGames: [
          { date: "4/15", opp: "巨人", result: "4-2", line: "4打数2安打 1盗塁", note: "右安 / 二安 / 盗塁" },
          { date: "4/14", opp: "巨人", result: "3-1", line: "4打数1安打", note: "中安 / 遊飛 / 二ゴロ" },
          { date: "4/13", opp: "巨人", result: "4-2", line: "5打数2安打", note: "右安 / 左安" },
          { date: "4/12", opp: "巨人", result: "4-3", line: "4打数1安打 1盗塁", note: "中安 / 盗塁" },
          { date: "4/11", opp: "巨人", result: "6-1", line: "4打数1安打", note: "左安" },
          { date: "4/10", opp: "DeNA", result: "5-2", line: "3打数2安打 1四球", note: "四球 / 中安 / 左安" },
        ],
        battedBall: [
          { label: "引っ張り", value: 34 },
          { label: "センター", value: 29 },
          { label: "逆方向", value: 37 },
        ],
      },
    },
    "山川 穂高": {
      hitter: {
        summary: [
          { label: "打率", value: ".282", accent: false },
          { label: "出塁率", value: ".356", accent: false },
          { label: "長打率", value: ".625", accent: false },
          { label: "OPS", value: ".981", accent: true },
          { label: "得点圏", value: ".333", accent: false },
          { label: "本塁打", value: "5", accent: false },
        ],
        splits: [
          { label: "対左投手", value: ".318 / OPS 1.022", note: "引っ張りの長打が出やすい。" },
          { label: "対右投手", value: ".263 / OPS .948", note: "四球込みで出塁も取れる。" },
          { label: "得点圏", value: ".333", note: "打点機会で優先度を上げやすい。" },
          { label: "本拠地", value: ".300 / OPS 1.010", note: "長打狙いの日に強く使いやすい。" },
        ],
        recentGames: [
          { date: "4/15", opp: "日本ハム", result: "5-4", line: "4打数1安打 1本塁打 2打点", note: "左本 / 三振 / 三邪飛" },
          { date: "4/14", opp: "日本ハム", result: "6-4", line: "4打数2安打 1打点", note: "中安 / 左２" },
          { date: "4/13", opp: "日本ハム", result: "6-4", line: "4打数1安打 1本塁打 2打点", note: "右本" },
          { date: "4/12", opp: "日本ハム", result: "2-5", line: "4打数0安打", note: "中飛 / 遊飛 / 三振" },
          { date: "4/11", opp: "日本ハム", result: "7-3", line: "4打数2安打 1本塁打 3打点", note: "左本 / 中安" },
          { date: "4/10", opp: "楽天", result: "4-1", line: "3打数1安打 1四球", note: "四球 / 右安" },
        ],
        battedBall: [
          { label: "引っ張り", value: 46 },
          { label: "センター", value: 21 },
          { label: "逆方向", value: 33 },
        ],
      },
    },
    "村上 宗隆": {
      hitter: {
        summary: [
          { label: "打率", value: ".214", accent: false },
          { label: "出塁率", value: ".333", accent: false },
          { label: "長打率", value: ".368", accent: false },
          { label: "OPS", value: ".701", accent: true },
          { label: "得点圏", value: ".182", accent: false },
          { label: "本塁打", value: "2", accent: false },
        ],
        splits: [
          { label: "対左投手", value: ".167 / OPS .612", note: "変化球対応をもう少し見たい。" },
          { label: "対右投手", value: ".235 / OPS .734", note: "四球は取れるが打球の上がり待ち。" },
          { label: "得点圏", value: ".182", note: "打点狙いでは慎重に見たい。" },
          { label: "最近6試合", value: "打率 .217 / 2本塁打", note: "一発はあるが波が大きい。" },
        ],
        recentGames: [
          { date: "4/15", opp: "DeNA", result: "2-4", line: "4打数0安打", note: "二飛 / 遊ゴロ / 三振" },
          { date: "4/14", opp: "DeNA", result: "3-1", line: "3打数1安打 1四球", note: "四球 / 中安" },
          { date: "4/13", opp: "DeNA", result: "1-3", line: "4打数1安打", note: "右安" },
          { date: "4/12", opp: "阪神", result: "5-4", line: "4打数1安打 1本塁打 2打点", note: "右本" },
          { date: "4/11", opp: "阪神", result: "2-6", line: "4打数0安打", note: "三振2" },
          { date: "4/10", opp: "阪神", result: "3-5", line: "3打数1安打 1本塁打", note: "中本" },
        ],
        battedBall: [
          { label: "引っ張り", value: 42 },
          { label: "センター", value: 18 },
          { label: "逆方向", value: 40 },
        ],
      },
    },
    "床田 寛樹": {
      pitcher: {
        summary: [
          { label: "防御率", value: "1.80", accent: false },
          { label: "WHIP", value: "0.95", accent: false },
          { label: "K/BB", value: "4.50", accent: false },
          { label: "QS率", value: "100%", accent: true },
          { label: "投球回", value: "20.0", accent: false },
          { label: "被打率", value: ".214", accent: false },
        ],
        splits: [
          { label: "対左打者", value: "被打率 .190 / WHIP 0.88", note: "インコース主体で押し込みやすい。" },
          { label: "対右打者", value: "被打率 .229 / WHIP 1.01", note: "ゴロを打たせて長い回を作りやすい。" },
          { label: "本拠地", value: "防御率 1.50", note: "球場込みでさらに安定寄り。" },
          { label: "得点圏被打率", value: ".167", note: "走者ありでも粘れるタイプ。" },
        ],
        recentGames: [
          { date: "4/15", opp: "中日", result: "勝", line: "7回 1失点 7奪三振", note: "101球 / QS" },
          { date: "4/09", opp: "巨人", result: "勝", line: "6回 1失点 5奪三振", note: "94球 / QS" },
          { date: "4/02", opp: "阪神", result: "-", line: "7回 2失点 6奪三振", note: "98球 / QS" },
        ],
        arsenal: [
          { pitch: "ストレート", velocity: "145", usage: "42%", whiff: "11%", avg: ".221" },
          { pitch: "スライダー", velocity: "132", usage: "24%", whiff: "18%", avg: ".188" },
          { pitch: "チェンジアップ", velocity: "128", usage: "18%", whiff: "22%", avg: ".167" },
          { pitch: "カーブ", velocity: "113", usage: "9%", whiff: "8%", avg: ".200" },
        ],
      },
    },
    "柳 裕也": {
      pitcher: {
        summary: [
          { label: "防御率", value: "0.86", accent: false },
          { label: "WHIP", value: "0.76", accent: false },
          { label: "K/BB", value: "8.50", accent: false },
          { label: "QS率", value: "100%", accent: true },
          { label: "投球回", value: "21.0", accent: false },
          { label: "被打率", value: ".182", accent: false },
        ],
        splits: [
          { label: "対左打者", value: "被打率 .206", note: "外角の変化球をうまく使えている。" },
          { label: "対右打者", value: "被打率 .160", note: "右には空振り率が高め。" },
          { label: "球場別", value: "神宮 0.00 / バンテリン 1.50", note: "球場差を見ても安定感は高い。" },
          { label: "得点圏被打率", value: ".000", note: "走者ありで踏ん張れている。" },
        ],
        recentGames: [
          { date: "4/10", opp: "阪神", result: "-", line: "6回 1失点 6奪三振", note: "97球 / QS" },
          { date: "4/03", opp: "ヤクルト", result: "勝", line: "9回 0失点 6奪三振", note: "120球 / 完投" },
          { date: "3/27", opp: "広島", result: "-", line: "6回 1失点 5奪三振", note: "91球 / QS" },
        ],
        arsenal: [
          { pitch: "ストレート", velocity: "141.0", usage: "39.7%", whiff: "4.1%", avg: ".179" },
          { pitch: "カットボール", velocity: "132.6", usage: "16.6%", whiff: "25.5%", avg: ".357" },
          { pitch: "フォーク", velocity: "132.5", usage: "15.6%", whiff: "20.8%", avg: ".214" },
          { pitch: "縦スライダー", velocity: "124.8", usage: "14.3%", whiff: "11.4%", avg: ".000" },
        ],
      },
    },
    "伊藤 大海": {
      pitcher: {
        summary: [
          { label: "防御率", value: "2.61", accent: false },
          { label: "WHIP", value: "0.97", accent: false },
          { label: "K/BB", value: "5.17", accent: false },
          { label: "QS率", value: "67%", accent: true },
          { label: "投球回", value: "20.2", accent: false },
          { label: "奪三振", value: "31", accent: false },
        ],
        splits: [
          { label: "対左打者", value: "被打率 .211", note: "高めのストレートで空振りを取れる。" },
          { label: "対右打者", value: "被打率 .198", note: "スライダーで追い込んで押し切れる。" },
          { label: "本拠地", value: "防御率 2.45", note: "ホームだと投球回を見込みやすい。" },
          { label: "得点圏被打率", value: ".190", note: "ピンチでも三振で切れる。" },
        ],
        recentGames: [
          { date: "4/13", opp: "ソフトバンク", result: "-", line: "8回 1失点 10奪三振", note: "111球 / QS" },
          { date: "4/06", opp: "ロッテ", result: "-", line: "7回 2失点 9奪三振", note: "104球 / QS" },
          { date: "3/29", opp: "楽天", result: "勝", line: "5.2回 1失点 5奪三振", note: "95球" },
        ],
        arsenal: [
          { pitch: "ストレート", velocity: "151.2", usage: "44%", whiff: "17%", avg: ".214" },
          { pitch: "スライダー", velocity: "137.4", usage: "21%", whiff: "28%", avg: ".176" },
          { pitch: "フォーク", velocity: "139.1", usage: "17%", whiff: "31%", avg: ".182" },
          { pitch: "カット", velocity: "144.0", usage: "10%", whiff: "12%", avg: ".238" },
        ],
      },
    },
  };

  const currentSeasonStatDetails = {
    "近本 光司": {
      hitter: { games: 12, avg: ".321", obp: ".389", slg: ".423", ops: ".812", runs: 8, hr: 1, rbi: 5, sb: 4, bb: 5, hbp: 1, k: 7, doubles: 3, triples: 1, tb: 22, pa: 56, ab: 49, hits: 16 },
    },
    "山川 穂高": {
      hitter: { games: 11, avg: ".282", obp: ".356", slg: ".625", ops: ".981", runs: 7, hr: 5, rbi: 13, sb: 0, bb: 4, hbp: 0, k: 11, doubles: 2, triples: 0, tb: 25, pa: 48, ab: 39, hits: 11 },
    },
    "村上 宗隆": {
      hitter: { games: 10, avg: ".214", obp: ".333", slg: ".368", ops: ".701", runs: 5, hr: 2, rbi: 6, sb: 0, bb: 7, hbp: 1, k: 10, doubles: 1, triples: 0, tb: 14, pa: 45, ab: 42, hits: 9 },
    },
    "岡本 和真": {
      hitter: { games: 12, avg: ".298", obp: ".377", slg: ".571", ops: ".948", runs: 9, hr: 4, rbi: 12, sb: 0, bb: 5, hbp: 2, k: 8, doubles: 3, triples: 0, tb: 24, pa: 53, ab: 47, hits: 14 },
    },
    "床田 寛樹": {
      pitcher: { games: 3, win: 2, lose: 0, sv: 0, hld: 0, era: "1.80", whip: "0.95", innings: "20.0", so: 18, hitsAllowed: 16, bb: 3, er: 4, qs: 3, qsRate: "100%", k9: "8.1" },
    },
    "柳 裕也": {
      pitcher: { games: 3, win: 1, lose: 0, sv: 0, hld: 0, era: "0.86", whip: "0.76", innings: "21.0", so: 17, hitsAllowed: 13, bb: 2, er: 2, qs: 3, qsRate: "100%", k9: "7.3" },
    },
    "伊藤 大海": {
      pitcher: { games: 3, win: 1, lose: 1, sv: 0, hld: 0, era: "2.61", whip: "0.97", innings: "20.2", so: 31, hitsAllowed: 17, bb: 6, er: 6, qs: 2, qsRate: "67%", k9: "13.5" },
    },
  };

  const zoneDataPresets = {
    "近本 光司": {
      hitter: {
        title: "ゾーン別打撃傾向",
        subtitle: "打率 / 長打率",
        cells: [
          { value: ".267", sub: "SLG .333" },
          { value: ".311", sub: "SLG .422" },
          { value: ".250", sub: "SLG .375" },
          { value: ".328", sub: "SLG .403" },
          { value: ".412", sub: "SLG .588" },
          { value: ".291", sub: "SLG .401" },
          { value: ".219", sub: "SLG .281" },
          { value: ".306", sub: "SLG .389" },
          { value: ".238", sub: "SLG .286" },
        ],
      },
    },
    "山川 穂高": {
      hitter: {
        title: "ゾーン別打撃傾向",
        subtitle: "打率 / 長打率",
        cells: [
          { value: ".231", sub: "SLG .462" },
          { value: ".289", sub: "SLG .611" },
          { value: ".250", sub: "SLG .500" },
          { value: ".310", sub: "SLG .690" },
          { value: ".364", sub: "SLG .909" },
          { value: ".282", sub: "SLG .641" },
          { value: ".182", sub: "SLG .318" },
          { value: ".255", sub: "SLG .536" },
          { value: ".205", sub: "SLG .410" },
        ],
      },
    },
    "村上 宗隆": {
      hitter: {
        title: "ゾーン別打撃傾向",
        subtitle: "打率 / 長打率",
        cells: [
          { value: ".154", sub: "SLG .231" },
          { value: ".188", sub: "SLG .375" },
          { value: ".167", sub: "SLG .250" },
          { value: ".222", sub: "SLG .389" },
          { value: ".278", sub: "SLG .611" },
          { value: ".205", sub: "SLG .367" },
          { value: ".143", sub: "SLG .214" },
          { value: ".211", sub: "SLG .333" },
          { value: ".167", sub: "SLG .286" },
        ],
      },
    },
    "床田 寛樹": {
      pitcher: {
        title: "ゾーン別被打傾向",
        subtitle: "被打率 / 空振り率",
        cells: [
          { value: ".167", sub: "Whiff 16%" },
          { value: ".188", sub: "Whiff 19%" },
          { value: ".214", sub: "Whiff 12%" },
          { value: ".205", sub: "Whiff 14%" },
          { value: ".176", sub: "Whiff 24%" },
          { value: ".227", sub: "Whiff 11%" },
          { value: ".250", sub: "Whiff 8%" },
          { value: ".238", sub: "Whiff 10%" },
          { value: ".286", sub: "Whiff 7%" },
        ],
      },
    },
    "柳 裕也": {
      pitcher: {
        title: "ゾーン別被打傾向",
        subtitle: "被打率 / 空振り率",
        cells: [
          { value: ".143", sub: "Whiff 12%" },
          { value: ".176", sub: "Whiff 15%" },
          { value: ".200", sub: "Whiff 10%" },
          { value: ".188", sub: "Whiff 18%" },
          { value: ".160", sub: "Whiff 26%" },
          { value: ".214", sub: "Whiff 13%" },
          { value: ".231", sub: "Whiff 7%" },
          { value: ".205", sub: "Whiff 9%" },
          { value: ".250", sub: "Whiff 5%" },
        ],
      },
    },
    "伊藤 大海": {
      pitcher: {
        title: "ゾーン別被打傾向",
        subtitle: "被打率 / 空振り率",
        cells: [
          { value: ".182", sub: "Whiff 20%" },
          { value: ".205", sub: "Whiff 23%" },
          { value: ".198", sub: "Whiff 16%" },
          { value: ".214", sub: "Whiff 21%" },
          { value: ".169", sub: "Whiff 31%" },
          { value: ".222", sub: "Whiff 17%" },
          { value: ".267", sub: "Whiff 11%" },
          { value: ".241", sub: "Whiff 12%" },
          { value: ".289", sub: "Whiff 8%" },
        ],
      },
    },
  };

  const findPlayerBase = (name) => playerPool.find((player) => player.name === name);
  const getPlayerProfile = (name) => {
    const specific = playerProfileData[name] ?? {};
    const base = findPlayerBase(name);
    const isPitcher = specific.position === "投手" || base?.positions?.includes("SP");
    return {
      name,
      team: specific.team ?? base?.team ?? "所属未設定",
      number: specific.number ?? (base?.number ? String(base.number) : "00"),
      kana: specific.kana ?? "かな情報準備中",
      position: specific.position ?? (isPitcher ? "投手" : "野手"),
      handed: specific.handed ?? (isPitcher ? "右投右打" : "右投右打"),
      hw: specific.hw ?? "180cm / 80kg",
      birthday: specific.birthday ?? "1998年1月1日",
      career: specific.career ?? "プロフィール準備中",
      draft: specific.draft ?? "ドラフト情報準備中",
      batting: specific.batting ?? [{ year: "2026", team: specific.team ?? base?.team ?? "-", games: 8, avg: ".250", hr: 1, rbi: 4, sb: 1, ops: ".710", pa: 32, ab: 28, hits: 7, doubles: 1, triples: 0, tb: 10, runs: 4, k: 5, bb: 3, hbp: 0, obp: ".333", slg: ".357" }],
      pitching: isPitcher ? (specific.pitching ?? [{ year: "2026", team: specific.team ?? base?.team ?? "-", games: 2, win: 1, lose: 0, era: "2.70", innings: "13.1", so: 11, whip: "1.05" }]) : [],
      isPitcher,
    };
  };

  const getPlayerFsSummary = (profile) => {
    const leaderRows = leaders.filter((item) => item.player === profile.name);
    const isFeatured = featuredPlayers.some((player) => player.name === profile.name);
    const isRisky = riskyPlayers.some((player) => player.name === profile.name);
    const currentBatting = profile.batting?.[0];
    const currentPitching = profile.pitching?.[0];
    const base = findPlayerBase(profile.name);

    let label = "様子見";
    let score = 72;
    let note = "カード条件とスタメン状況を見ながら判断したい選手です。";

    if (isFeatured) {
      label = "起用候補";
      score = 88;
      note = "今日の注目枠。相性やカード条件も良く、先発候補として見やすい状態です。";
    } else if (leaderRows.length > 0) {
      label = "有力候補";
      score = 82;
      note = "主要ランキングに絡んでいるため、数字面からも起用価値を見つけやすい選手です。";
    } else if (isRisky) {
      label = "要注意";
      score = 56;
      note = "起用するなら直前情報や相手先発との相性を確認したい状態です。";
    }

    const recentForm = profile.isPitcher
      ? [
          `直近成績: ${currentPitching?.games ?? 0}試合 / 防御率 ${currentPitching?.era ?? "-"}`,
          `イニングと奪三振: ${currentPitching?.innings ?? "-"}回 / ${currentPitching?.so ?? 0}奪三振`,
          isFeatured ? "先発候補として見やすい流れです。" : "球数や対戦相手を見ながら慎重に判断したいです。",
        ]
      : [
          `直近成績: ${currentBatting?.games ?? 0}試合 / 打率 ${currentBatting?.avg ?? "-"}`,
          `長打と得点関与: ${currentBatting?.hr ?? 0}本塁打 / ${currentBatting?.rbi ?? 0}打点 / ${currentBatting?.sb ?? 0}盗塁`,
          isRisky ? "状態確認を優先したいです。" : "今日のカードに合わせて起用しやすい状態です。",
        ];

    const teamLeagueMap = {
      阪神: "central",
      巨人: "central",
      DeNA: "central",
      広島: "central",
      ヤクルト: "central",
      中日: "central",
      ソフトバンク: "pacific",
      日本ハム: "pacific",
      ロッテ: "pacific",
      楽天: "pacific",
      オリックス: "pacific",
      西武: "pacific",
    };

    const leagueKey = teamLeagueMap[profile.team];
    const rankingSource = leagueKey ? rankingPageData[leagueKey] : null;
    const rankingBuckets = rankingSource
      ? profile.isPitcher
        ? Object.values(rankingSource.pitching)
        : Object.values(rankingSource.batting)
      : [];

    const rankingRelations = rankingBuckets
      .map((category) => {
        const matched = category.rows.find((row) => row.player === profile.name);
        if (!matched) return null;
        return {
          label: `${category.title}ランキング`,
          rank: `${matched.rank}位`,
        };
      })
      .filter(Boolean);

    const alternatives = playerPool
      .filter((player) => {
        if (player.name === profile.name) return false;
        if (profile.isPitcher) return player.positions.includes("SP");
        if (base?.positions?.includes("C")) return player.positions.includes("C");
        if (base?.positions?.includes("OF")) return player.positions.includes("OF");
        return player.positions.some((pos) => base?.positions?.includes(pos));
      })
      .slice(0, 3);

    return { label, score, note, recentForm, rankingRelations, alternatives };
  };

  const getPlayerScheduleInfo = (name) => {
    const base = playerScheduleData[name];
    if (base) return base;
    const team = findPlayerBase(name)?.team ?? playerProfileData[name]?.team ?? "所属未定";
    return {
      today: {
        status: "出場情報待ち",
        matchup: `${team}の当日カードを確認`,
        note: "スタメン確定後に最終判断したいです。",
      },
      next: {
        status: "次回情報待ち",
        matchup: `${team}の次戦情報を確認`,
        note: "予告先発や出場見込みが出てから確認したいです。",
      },
    };
  };

  const getPlayerAdvancedStats = (profile) => {
    const currentBatting = profile.batting?.[0] ?? {};
    const currentPitching = profile.pitching?.[0] ?? {};
    const advanced = advancedPlayerData[profile.name];
    const detailPreset = currentSeasonStatDetails[profile.name];
    const zonePreset = zoneDataPresets[profile.name];

    if (profile.isPitcher) {
      const detailSource = detailPreset?.pitcher ?? {
        games: currentPitching.games ?? "-",
        win: currentPitching.win ?? 0,
        lose: currentPitching.lose ?? 0,
        sv: currentPitching.sv ?? 0,
        hld: currentPitching.hld ?? 0,
        era: currentPitching.era ?? "-",
        whip: currentPitching.whip ?? "-",
        innings: currentPitching.innings ?? "-",
        so: currentPitching.so ?? 0,
        hitsAllowed: currentPitching.hitsAllowed ?? "-",
        bb: currentPitching.bb ?? "-",
        er: currentPitching.er ?? "-",
        qs: currentPitching.qs ?? "-",
        qsRate: currentPitching.qsRate ?? "-",
        k9: currentPitching.k9 ?? "-",
      };

      const zone = zonePreset?.pitcher ?? {
        title: "ゾーン別被打傾向",
        subtitle: "被打率 / 空振り率",
        cells: [
          { value: ".210", sub: "Whiff 14%" },
          { value: ".224", sub: "Whiff 16%" },
          { value: ".238", sub: "Whiff 11%" },
          { value: ".232", sub: "Whiff 13%" },
          { value: ".201", sub: "Whiff 22%" },
          { value: ".241", sub: "Whiff 12%" },
          { value: ".276", sub: "Whiff 8%" },
          { value: ".255", sub: "Whiff 9%" },
          { value: ".298", sub: "Whiff 6%" },
        ],
      };

      const baseData = {
        summary: [
          { label: "防御率", value: detailSource.era, accent: false },
          { label: "WHIP", value: detailSource.whip, accent: false },
          { label: "奪三振", value: String(detailSource.so), accent: false },
          { label: "QS率", value: detailSource.qsRate, accent: true },
          { label: "投球回", value: detailSource.innings, accent: false },
          { label: "K/9", value: detailSource.k9, accent: false },
        ],
        statGroups: [
          { title: "指標の土台", items: [{ label: "防御率", value: detailSource.era }, { label: "WHIP", value: detailSource.whip }, { label: "投球回", value: detailSource.innings }, { label: "奪三振", value: detailSource.so }] },
          { title: "勝敗 / 救援", items: [{ label: "勝利", value: detailSource.win }, { label: "敗戦", value: detailSource.lose }, { label: "セーブ", value: detailSource.sv }, { label: "ホールド", value: detailSource.hld }] },
          { title: "失点・走者", items: [{ label: "被安打", value: detailSource.hitsAllowed }, { label: "与四球", value: detailSource.bb }, { label: "自責点", value: detailSource.er }, { label: "QS", value: detailSource.qs }] },
          { title: "ボリューム", items: [{ label: "登板", value: detailSource.games }, { label: "QS率", value: detailSource.qsRate }, { label: "K/9", value: detailSource.k9 }, { label: "投球回", value: detailSource.innings }] },
        ],
        splits: advanced?.pitcher?.splits ?? [
          { label: "対左打者", value: "データ準備中", note: "左右別データは準備中です。" },
          { label: "対右打者", value: "データ準備中", note: "左右別データは準備中です。" },
          { label: "得点圏被打率", value: "データ準備中", note: "走者ありの被打傾向は準備中です。" },
          { label: "球場別", value: "データ準備中", note: "球場別の見え方は準備中です。" },
        ],
        recentGames: advanced?.pitcher?.recentGames ?? [
          { date: "最近", opp: profile.team, result: "-", line: `${detailSource.innings}回 / ${detailSource.so}奪三振`, note: "詳細データ準備中" },
        ],
        arsenal: advanced?.pitcher?.arsenal ?? [
          { pitch: "ストレート", velocity: "-", usage: "-", whiff: "-", avg: "-" },
        ],
        zone,
        selectionNotes: [
          "QS率と投球回を見ると、ポイント制でどこまで積みやすいかを判断しやすいです。",
          "左右別と球場別は、対戦相手ごとの事故リスクを見るために優先して確認したい項目です。",
        ],
      };

      return { ...baseData, ...(advanced?.pitcher ?? {}), zone };
    }

    const detailSource = detailPreset?.hitter ?? {
      games: currentBatting.games ?? "-",
      avg: currentBatting.avg ?? "-",
      obp: currentBatting.obp ?? "-",
      slg: currentBatting.slg ?? "-",
      ops: currentBatting.ops ?? "-",
      runs: currentBatting.runs ?? "-",
      hr: currentBatting.hr ?? 0,
      rbi: currentBatting.rbi ?? 0,
      sb: currentBatting.sb ?? 0,
      bb: currentBatting.bb ?? "-",
      hbp: currentBatting.hbp ?? "-",
      k: currentBatting.k ?? "-",
      doubles: currentBatting.doubles ?? "-",
      triples: currentBatting.triples ?? "-",
      tb: currentBatting.tb ?? "-",
      pa: currentBatting.pa ?? "-",
      ab: currentBatting.ab ?? "-",
      hits: currentBatting.hits ?? "-",
    };

    const zone = zonePreset?.hitter ?? {
      title: "ゾーン別打撃傾向",
      subtitle: "打率 / 長打率",
      cells: [
        { value: ".212", sub: "SLG .288" },
        { value: ".254", sub: "SLG .361" },
        { value: ".223", sub: "SLG .314" },
        { value: ".278", sub: "SLG .402" },
        { value: ".327", sub: "SLG .588" },
        { value: ".266", sub: "SLG .411" },
        { value: ".188", sub: "SLG .244" },
        { value: ".232", sub: "SLG .331" },
        { value: ".201", sub: "SLG .280" },
      ],
    };

    const baseData = {
      summary: [
        { label: "打率", value: detailSource.avg, accent: false },
        { label: "出塁率", value: detailSource.obp, accent: false },
        { label: "長打率", value: detailSource.slg, accent: false },
        { label: "OPS", value: detailSource.ops, accent: true },
        { label: "得点", value: String(detailSource.runs), accent: false },
        { label: "盗塁", value: String(detailSource.sb), accent: false },
      ],
      statGroups: [
        { title: "打撃の核", items: [{ label: "打率", value: detailSource.avg }, { label: "出塁率", value: detailSource.obp }, { label: "長打率", value: detailSource.slg }, { label: "OPS", value: detailSource.ops }] },
        { title: "得点に絡む", items: [{ label: "得点", value: detailSource.runs }, { label: "本塁打", value: detailSource.hr }, { label: "打点", value: detailSource.rbi }, { label: "盗塁", value: detailSource.sb }] },
        { title: "ポイント寄り", items: [{ label: "四球", value: detailSource.bb }, { label: "死球", value: detailSource.hbp }, { label: "三振", value: detailSource.k }, { label: "2B", value: detailSource.doubles }, { label: "3B", value: detailSource.triples }, { label: "TB", value: detailSource.tb }] },
        { title: "打席量", items: [{ label: "試合", value: detailSource.games }, { label: "打席", value: detailSource.pa }, { label: "打数", value: detailSource.ab }, { label: "安打", value: detailSource.hits }] },
      ],
      splits: advanced?.hitter?.splits ?? [
        { label: "対左投手", value: "データ準備中", note: "左右別データは準備中です。" },
        { label: "対右投手", value: "データ準備中", note: "左右別データは準備中です。" },
        { label: "得点圏", value: "データ準備中", note: "得点圏の打撃傾向は準備中です。" },
        { label: "最近6試合", value: "データ準備中", note: "直近のゲームログは準備中です。" },
      ],
      recentGames: advanced?.hitter?.recentGames ?? [
        { date: "最近", opp: profile.team, result: "-", line: `${detailSource.games}試合 / ${detailSource.avg}`, note: "詳細データ準備中" },
      ],
      zone,
      selectionNotes: [
        "OPSだけでなく、得点・四球・総塁打まで見るとポイント系ルールとの相性を判断しやすいです。",
        "左右別と得点圏は、今日の相手投手に対してどこまで強く押せるかを見る材料になります。",
      ],
    };

    return { ...baseData, ...(advanced?.hitter ?? {}), zone };
  };

  const getPlayerScoringImpact = (profile) => {
    const currentBatting = profile.batting?.[0];
    const currentPitching = profile.pitching?.[0];

    if (profile.isPitcher) {
      return {
        direct: [
          { label: "カテゴリ / ロト型で直結", values: [`防御率 ${currentPitching?.era ?? "-"}`, `勝利 ${currentPitching?.win ?? 0}`, `奪三振 ${currentPitching?.so ?? 0}`, `WHIP ${currentPitching?.whip ?? "-"}`] },
          { label: "ポイント / DFS型で直結", values: [`投球回 ${currentPitching?.innings ?? "-"}`, `奪三振 ${currentPitching?.so ?? 0}`, `防御率 ${currentPitching?.era ?? "-"}`, `WHIP ${currentPitching?.whip ?? "-"}`] },
        ],
        keep: ["投球回", "奪三振", "防御率", "WHIP", "勝利/セーブ", "最近6試合", "左右別・球場別"],
        add: ["被安打(H)", "与四球(BB)", "自責点(ER)", "QS率 / 7回到達率", "ホールド(HLD・救援時)"],
      };
    }

    return {
      direct: [
        { label: "カテゴリ / ロト型で直結", values: [`打率 ${currentBatting?.avg ?? "-"}`, `本塁打 ${currentBatting?.hr ?? 0}`, `打点 ${currentBatting?.rbi ?? 0}`, `盗塁 ${currentBatting?.sb ?? 0}`] },
        { label: "ポイント / DFS型で直結", values: [`本塁打 ${currentBatting?.hr ?? 0}`, `打点 ${currentBatting?.rbi ?? 0}`, `盗塁 ${currentBatting?.sb ?? 0}`, `OPS ${currentBatting?.ops ?? "-"}`] },
      ],
      keep: ["打率", "本塁打", "打点", "盗塁", "OPS", "左右別", "得点圏", "最近6試合"],
      add: ["得点(R)", "四球(BB)", "三振(K)", "総塁打(TB)", "二塁打 / 三塁打", "打順・打席数"],
    };
  };

  const fieldSlots = [
    { key: "OF-L", label: "左翼", allowed: ["OF"], position: "left-[12%] top-[30%] -translate-x-1/2 -translate-y-1/2" },
    { key: "OF-C", label: "中堅", allowed: ["OF"], position: "left-1/2 top-[19%] -translate-x-1/2 -translate-y-1/2" },
    { key: "OF-R", label: "右翼", allowed: ["OF"], position: "left-[88%] top-[30%] -translate-x-1/2 -translate-y-1/2" },
    { key: "3B", label: "三塁", allowed: ["3B"], position: "left-[27%] top-[58%] -translate-x-1/2 -translate-y-1/2" },
    { key: "SS", label: "遊撃", allowed: ["SS"], position: "left-[41%] top-[47%] -translate-x-1/2 -translate-y-1/2" },
    { key: "2B", label: "二塁", allowed: ["2B"], position: "left-[59%] top-[47%] -translate-x-1/2 -translate-y-1/2" },
    { key: "1B", label: "一塁", allowed: ["1B"], position: "left-[73%] top-[58%] -translate-x-1/2 -translate-y-1/2" },
    { key: "SP", label: "投手", allowed: ["SP"], position: "left-1/2 top-[66.5%] -translate-x-1/2 -translate-y-1/2" },
    { key: "C", label: "捕手", allowed: ["C"], position: "left-1/2 top-[91%] -translate-x-1/2 -translate-y-1/2" },
  ];

  const playerPool = [
    { name: "甲斐 拓也", team: "巨人", positions: ["C"], type: "安定型", number: 10 },
    { name: "坂倉 将吾", team: "広島", positions: ["C"], type: "打力型", number: 31 },
    { name: "山川 穂高", team: "ソフトバンク", positions: ["1B"], type: "長打型", number: 25 },
    { name: "岡本 和真", team: "巨人", positions: ["1B", "3B"], type: "中軸型", number: 25 },
    { name: "浅村 栄斗", team: "楽天", positions: ["1B", "2B"], type: "打点型", number: 3 },
    { name: "牧 秀悟", team: "DeNA", positions: ["2B", "3B"], type: "打点型", number: 2 },
    { name: "吉川 尚輝", team: "巨人", positions: ["2B"], type: "安定型", number: 2 },
    { name: "村上 宗隆", team: "ヤクルト", positions: ["3B", "1B"], type: "爆発型", number: 55 },
    { name: "宮﨑 敏郎", team: "DeNA", positions: ["3B"], type: "安定型", number: 51 },
    { name: "源田 壮亮", team: "西武", positions: ["SS"], type: "守備型", number: 6 },
    { name: "長岡 秀樹", team: "ヤクルト", positions: ["SS"], type: "安定型", number: 7 },
    { name: "紅林 弘太郎", team: "オリックス", positions: ["SS"], type: "バランス型", number: 24 },
    { name: "近本 光司", team: "阪神", positions: ["OF"], type: "盗塁型", number: 5 },
    { name: "森下 翔太", team: "阪神", positions: ["OF"], type: "バランス型", number: 1 },
    { name: "万波 中正", team: "日本ハム", positions: ["OF"], type: "長打型", number: 66 },
    { name: "周東 佑京", team: "ソフトバンク", positions: ["OF", "2B"], type: "盗塁型", number: 23 },
    { name: "岡林 勇希", team: "中日", positions: ["OF"], type: "機動力型", number: 1 },
    { name: "藤原 恭大", team: "ロッテ", positions: ["OF"], type: "スピード型", number: 1 },
    { name: "床田 寛樹", team: "広島", positions: ["SP"], type: "安定型", number: 28 },
    { name: "東 克樹", team: "DeNA", positions: ["SP"], type: "安定型", number: 11 },
    { name: "伊藤 大海", team: "日本ハム", positions: ["SP"], type: "奪三振型", number: 17 },
    { name: "才木 浩人", team: "阪神", positions: ["SP"], type: "安定型", number: 35 },
    { name: "柳 裕也", team: "中日", positions: ["SP"], type: "慎重型", number: 17 },
  ];

  const presetTemplates = {
    カスタム: {
      description: "自由に選手を入れ替えて、自分だけの理想のチームを作るプリセット。",
      lineup: {
        "OF-L": null,
        "OF-C": null,
        "OF-R": null,
        "3B": null,
        "SS": null,
        "2B": null,
        "1B": null,
        "SP": null,
        "C": null,
      },
      bench: Array(10).fill(null),
      tips: [
        "まずは先発投手と上位打線から埋めると、編成の土台が作りやすいです。",
        "迷った時は、安定して試合に出る選手を優先すると失敗しにくいです。",
      ],
    },
    安定重視: {
      description: "先発投手と上位打線中心で、堅実に積みにいく編成。",
      lineup: {
        "OF-L": { name: "近本 光司", team: "阪神", positions: ["OF"] },
        "OF-C": { name: "岡林 勇希", team: "中日", positions: ["OF"] },
        "OF-R": { name: "森下 翔太", team: "阪神", positions: ["OF"] },
        "3B": { name: "宮﨑 敏郎", team: "DeNA", positions: ["3B"] },
        "SS": { name: "長岡 秀樹", team: "ヤクルト", positions: ["SS"] },
        "2B": { name: "吉川 尚輝", team: "巨人", positions: ["2B"] },
        "1B": { name: "山川 穂高", team: "ソフトバンク", positions: ["1B"] },
        "SP": { name: "床田 寛樹", team: "広島", positions: ["SP"] },
        "C": { name: "甲斐 拓也", team: "巨人", positions: ["C"] },
      },
      bench: [
        { name: "東 克樹", team: "DeNA", positions: ["SP"] },
        { name: "牧 秀悟", team: "DeNA", positions: ["2B", "3B"] },
        { name: "村上 宗隆", team: "ヤクルト", positions: ["3B", "1B"] },
        { name: "万波 中正", team: "日本ハム", positions: ["OF"] },
        null,
        null,
        null,
        null,
        null,
        null,
      ],
      tips: [
        "今日は長打狙いに寄せすぎず、出塁と投球回を優先したい日です。",
        "試合開始前にスタメン確定情報を確認して、要注意選手の扱いを見直したいです。",
      ],
    },
    長打狙い: {
      description: "長打・打点を取りに行く攻撃型プリセット。",
      lineup: {
        "OF-L": { name: "万波 中正", team: "日本ハム", positions: ["OF"] },
        "OF-C": { name: "森下 翔太", team: "阪神", positions: ["OF"] },
        "OF-R": { name: "近本 光司", team: "阪神", positions: ["OF"] },
        "3B": { name: "村上 宗隆", team: "ヤクルト", positions: ["3B", "1B"] },
        "SS": { name: "長岡 秀樹", team: "ヤクルト", positions: ["SS"] },
        "2B": { name: "牧 秀悟", team: "DeNA", positions: ["2B", "3B"] },
        "1B": { name: "岡本 和真", team: "巨人", positions: ["1B", "3B"] },
        "SP": { name: "伊藤 大海", team: "日本ハム", positions: ["SP"] },
        "C": { name: "坂倉 将吾", team: "広島", positions: ["C"] },
      },
      bench: [
        { name: "山川 穂高", team: "ソフトバンク", positions: ["1B"] },
        { name: "東 克樹", team: "DeNA", positions: ["SP"] },
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
      ],
      tips: [
        "長打発生度が高いカードでは、中軸打者を厚めに入れると爆発力を取りにいけます。",
        "投手戦寄りのカードでは、長打型ばかりに寄せすぎない方が安定しやすいです。",
      ],
    },
    守備重視: {
      description: "失点しにくさや守りの安定感を意識した慎重型プリセット。",
      lineup: {
        "OF-L": { name: "岡林 勇希", team: "中日", positions: ["OF"] },
        "OF-C": { name: "近本 光司", team: "阪神", positions: ["OF"] },
        "OF-R": { name: "周東 佑京", team: "ソフトバンク", positions: ["OF", "2B"] },
        "3B": { name: "宮﨑 敏郎", team: "DeNA", positions: ["3B"] },
        "SS": { name: "源田 壮亮", team: "西武", positions: ["SS"] },
        "2B": { name: "吉川 尚輝", team: "巨人", positions: ["2B"] },
        "1B": { name: "山川 穂高", team: "ソフトバンク", positions: ["1B"] },
        "SP": { name: "東 克樹", team: "DeNA", positions: ["SP"] },
        "C": { name: "甲斐 拓也", team: "巨人", positions: ["C"] },
      },
      bench: [
        { name: "床田 寛樹", team: "広島", positions: ["SP"] },
        { name: "柳 裕也", team: "中日", positions: ["SP"] },
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
      ],
      tips: [
        "守備重視の考え方では、派手さよりも出場の安定と崩れにくさを優先したいです。",
        "投手影響度が高いカードでは、このプリセットが使いやすくなります。",
      ],
    },
    盗塁重視: {
      description: "機動力と出塁を重視したスピード型プリセット。",
      lineup: {
        "OF-L": { name: "近本 光司", team: "阪神", positions: ["OF"] },
        "OF-C": { name: "岡林 勇希", team: "中日", positions: ["OF"] },
        "OF-R": { name: "周東 佑京", team: "ソフトバンク", positions: ["OF", "2B"] },
        "3B": { name: "宮﨑 敏郎", team: "DeNA", positions: ["3B"] },
        "SS": { name: "源田 壮亮", team: "西武", positions: ["SS"] },
        "2B": { name: "吉川 尚輝", team: "巨人", positions: ["2B"] },
        "1B": { name: "山川 穂高", team: "ソフトバンク", positions: ["1B"] },
        "SP": { name: "床田 寛樹", team: "広島", positions: ["SP"] },
        "C": { name: "坂倉 将吾", team: "広島", positions: ["C"] },
      },
      bench: [
        { name: "森下 翔太", team: "阪神", positions: ["OF"] },
        { name: "東 克樹", team: "DeNA", positions: ["SP"] },
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
      ],
      tips: [
        "盗塁発生度が高いカードでは、出塁型の選手を優先するとこのプリセットが生きやすいです。",
        "長打特化の日でも、機動力枠を1〜2人残しておくとバランスが取りやすいです。",
      ],
    },
  };

  const rosterTypeConfigs = {
    season: {
      label: "シーズン型",
      title: "長く運用する標準型",
      description: "先発9 + ベンチ10。普段使いのメインチームを保存して、長い目で微調整する前提です。",
      supplement: "無料プランでまず1枠試したい人に向いた型。長く使うベースチームを持ちやすいです。",
      closestStyle: "近い遊び方: Yahoo / ESPN などのシーズン型に近い感覚",
      benchSlots: [
        { key: "season-of1", label: "OF1", allowed: ["OF"] },
        { key: "season-of2", label: "OF2", allowed: ["OF"] },
        { key: "season-inf1", label: "INF1", allowed: ["1B", "2B", "3B", "SS"] },
        { key: "season-inf2", label: "INF2", allowed: ["1B", "2B", "3B", "SS"] },
        { key: "season-sp1", label: "SP1", allowed: ["SP"] },
        { key: "season-sp2", label: "SP2", allowed: ["SP"] },
        { key: "season-p1", label: "P1", allowed: ["SP"] },
        { key: "season-p2", label: "P2", allowed: ["SP"] },
        { key: "season-util1", label: "UTIL1", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
        { key: "season-util2", label: "UTIL2", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
      ],
    },
    daily: {
      label: "デイリー型",
      title: "その日の判断を素早く作る短期型",
      description: "先発9 + ベンチ6。対戦カードや調子を見ながら、その日向けに軽く組み替える前提です。",
      supplement: "長打狙い・盗塁重視などテーマ別に回しやすい型。毎日の最適化を重視する人向きです。",
      closestStyle: "近い遊び方: DraftKings のような日単位で組み直す感覚に近い",
      benchSlots: [
        { key: "daily-of1", label: "OF1", allowed: ["OF"] },
        { key: "daily-of2", label: "OF2", allowed: ["OF"] },
        { key: "daily-inf1", label: "INF1", allowed: ["1B", "2B", "3B", "SS"] },
        { key: "daily-inf2", label: "INF2", allowed: ["1B", "2B", "3B", "SS"] },
        { key: "daily-p1", label: "P1", allowed: ["SP"] },
        { key: "daily-p2", label: "P2", allowed: ["SP"] },
      ],
    },
  };

  const ruleRosterConfigs = {
  Yahoo: {
    title: "Yahoo準拠表示",
    description: "Util と投手汎用枠を含む、Yahoo Fantasy Baseball を意識した編成枠です。",
    groups: [
      {
        title: "野手枠",
        slots: [
          { key: "y-c", label: "C", allowed: ["C"] },
          { key: "y-1b", label: "1B", allowed: ["1B"] },
          { key: "y-2b", label: "2B", allowed: ["2B"] },
          { key: "y-3b", label: "3B", allowed: ["3B"] },
          { key: "y-ss", label: "SS", allowed: ["SS"] },
          { key: "y-of1", label: "OF1", allowed: ["OF"] },
          { key: "y-of2", label: "OF2", allowed: ["OF"] },
          { key: "y-of3", label: "OF3", allowed: ["OF"] },
          { key: "y-util1", label: "UTIL1", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
          { key: "y-util2", label: "UTIL2", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
        ],
      },
      {
        title: "投手枠",
        slots: [
          { key: "y-sp1", label: "SP1", allowed: ["SP"] },
          { key: "y-sp2", label: "SP2", allowed: ["SP"] },
          { key: "y-rp1", label: "RP1", allowed: ["SP"] },
          { key: "y-rp2", label: "RP2", allowed: ["SP"] },
          { key: "y-p1", label: "P1", allowed: ["SP"] },
          { key: "y-p2", label: "P2", allowed: ["SP"] },
          { key: "y-p3", label: "P3", allowed: ["SP"] },
          { key: "y-p4", label: "P4", allowed: ["SP"] },
        ],
      },
      {
        title: "ベンチ枠",
        slots: [
          { key: "y-bn1", label: "BN1", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "y-bn2", label: "BN2", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "y-bn3", label: "BN3", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "y-bn4", label: "BN4", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "y-bn5", label: "BN5", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
        ],
      },
    ],
  },
  ESPN: {
    title: "ESPN準拠表示",
    description: "UT と 7P を含む、ESPN Fantasy Baseball の標準寄りの見え方です。",
    groups: [
      {
        title: "野手枠",
        slots: [
          { key: "e-c", label: "C", allowed: ["C"] },
          { key: "e-1b", label: "1B", allowed: ["1B"] },
          { key: "e-2b", label: "2B", allowed: ["2B"] },
          { key: "e-3b", label: "3B", allowed: ["3B"] },
          { key: "e-ss", label: "SS", allowed: ["SS"] },
          { key: "e-of1", label: "OF1", allowed: ["OF"] },
          { key: "e-of2", label: "OF2", allowed: ["OF"] },
          { key: "e-of3", label: "OF3", allowed: ["OF"] },
          { key: "e-ut", label: "UT", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
        ],
      },
      {
        title: "投手枠",
        slots: [
          { key: "e-p1", label: "P1", allowed: ["SP"] },
          { key: "e-p2", label: "P2", allowed: ["SP"] },
          { key: "e-p3", label: "P3", allowed: ["SP"] },
          { key: "e-p4", label: "P4", allowed: ["SP"] },
          { key: "e-p5", label: "P5", allowed: ["SP"] },
          { key: "e-p6", label: "P6", allowed: ["SP"] },
          { key: "e-p7", label: "P7", allowed: ["SP"] },
        ],
      },
      {
        title: "ベンチ枠",
        slots: [
          { key: "e-bn1", label: "BN1", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "e-bn2", label: "BN2", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "e-bn3", label: "BN3", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "e-bn4", label: "BN4", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "e-bn5", label: "BN5", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
        ],
      },
    ],
  },
  DraftKings: {
    title: "DraftKings準拠表示",
    description: "その日ごとに組み替える DFS 前提のため、守備位置より FLEX 中心で見る表示です。",
    groups: [
      {
        title: "FLEX枠",
        slots: [
          { key: "dk-flex1", label: "FLEX1", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "dk-flex2", label: "FLEX2", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "dk-flex3", label: "FLEX3", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "dk-flex4", label: "FLEX4", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "dk-flex5", label: "FLEX5", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "dk-flex6", label: "FLEX6", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
        ],
      },
    ],
  },
  Fantrax: {
    title: "Fantrax準拠表示",
    description: "カスタム性が高い前提で、汎用枠を多めに置いた比較用の標準パターンです。",
    groups: [
      {
        title: "野手枠",
        slots: [
          { key: "f-c", label: "C", allowed: ["C"] },
          { key: "f-1b", label: "1B", allowed: ["1B"] },
          { key: "f-2b", label: "2B", allowed: ["2B"] },
          { key: "f-3b", label: "3B", allowed: ["3B"] },
          { key: "f-ss", label: "SS", allowed: ["SS"] },
          { key: "f-of1", label: "OF1", allowed: ["OF"] },
          { key: "f-of2", label: "OF2", allowed: ["OF"] },
          { key: "f-of3", label: "OF3", allowed: ["OF"] },
          { key: "f-util", label: "UTIL", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
        ],
      },
      {
        title: "投手枠",
        slots: [
          { key: "f-p1", label: "P1", allowed: ["SP"] },
          { key: "f-p2", label: "P2", allowed: ["SP"] },
          { key: "f-p3", label: "P3", allowed: ["SP"] },
          { key: "f-p4", label: "P4", allowed: ["SP"] },
          { key: "f-p5", label: "P5", allowed: ["SP"] },
        ],
      },
      {
        title: "ベンチ枠",
        slots: [
          { key: "f-bn1", label: "BN1", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "f-bn2", label: "BN2", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "f-bn3", label: "BN3", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "f-bn4", label: "BN4", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "f-bn5", label: "BN5", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "f-bn6", label: "BN6", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
        ],
      },
    ],
  },
  FSJ: {
    title: "FSJ準拠表示",
    description: "DH 2枠、年俸制、正選手28名+補欠12名を意識した大きめの編成表示です。",
    groups: [
      {
        title: "野手枠",
        slots: [
          { key: "fsj-c1", label: "C1", allowed: ["C"] },
          { key: "fsj-c2", label: "C2", allowed: ["C"] },
          { key: "fsj-1b1", label: "1B1", allowed: ["1B"] },
          { key: "fsj-1b2", label: "1B2", allowed: ["1B"] },
          { key: "fsj-2b1", label: "2B1", allowed: ["2B"] },
          { key: "fsj-2b2", label: "2B2", allowed: ["2B"] },
          { key: "fsj-3b1", label: "3B1", allowed: ["3B"] },
          { key: "fsj-3b2", label: "3B2", allowed: ["3B"] },
          { key: "fsj-ss1", label: "SS1", allowed: ["SS"] },
          { key: "fsj-ss2", label: "SS2", allowed: ["SS"] },
          { key: "fsj-of1", label: "OF1", allowed: ["OF"] },
          { key: "fsj-of2", label: "OF2", allowed: ["OF"] },
          { key: "fsj-of3", label: "OF3", allowed: ["OF"] },
          { key: "fsj-of4", label: "OF4", allowed: ["OF"] },
          { key: "fsj-of5", label: "OF5", allowed: ["OF"] },
          { key: "fsj-of6", label: "OF6", allowed: ["OF"] },
          { key: "fsj-dh1", label: "DH1", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
          { key: "fsj-dh2", label: "DH2", allowed: ["C", "1B", "2B", "3B", "SS", "OF"] },
        ],
      },
      {
        title: "投手枠",
        slots: [
          { key: "fsj-sp1", label: "SP1", allowed: ["SP"] },
          { key: "fsj-sp2", label: "SP2", allowed: ["SP"] },
          { key: "fsj-sp3", label: "SP3", allowed: ["SP"] },
          { key: "fsj-sp4", label: "SP4", allowed: ["SP"] },
          { key: "fsj-sp5", label: "SP5", allowed: ["SP"] },
          { key: "fsj-sp6", label: "SP6", allowed: ["SP"] },
          { key: "fsj-rp1", label: "RP1", allowed: ["SP"] },
          { key: "fsj-rp2", label: "RP2", allowed: ["SP"] },
          { key: "fsj-rp3", label: "RP3", allowed: ["SP"] },
          { key: "fsj-swp", label: "SWP", allowed: ["SP"] },
        ],
      },
      {
        title: "補欠枠",
        slots: [
          { key: "fsj-bn1", label: "BN1", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn2", label: "BN2", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn3", label: "BN3", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn4", label: "BN4", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn5", label: "BN5", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn6", label: "BN6", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn7", label: "BN7", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn8", label: "BN8", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn9", label: "BN9", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn10", label: "BN10", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn11", label: "BN11", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
          { key: "fsj-bn12", label: "BN12", allowed: ["C", "1B", "2B", "3B", "SS", "OF", "SP"] },
        ],
      },
    ],
  },
};

const getRuleSlotGridClass = (count) => {
  if (count >= 16) return "grid gap-3 sm:grid-cols-2 xl:grid-cols-6";
  if (count >= 10) return "grid gap-3 sm:grid-cols-2 xl:grid-cols-5";
  if (count >= 7) return "grid gap-3 sm:grid-cols-2 xl:grid-cols-4";
  return "grid gap-3 sm:grid-cols-2 xl:grid-cols-3";
};

const collectPresetPlayers = (presetName) => {
  const preset = presetTemplates[presetName] ?? presetTemplates["カスタム"];
  return [...Object.values(preset.lineup).filter(Boolean), ...preset.bench.filter(Boolean)];
};

const createRuleLineupState = (ruleKey, presetName = "安定重視") => {
  const config = ruleRosterConfigs[ruleKey];
  const sourcePlayers = collectPresetPlayers(presetName);
  const used = new Set();
  const state = {};

  config.groups.forEach((group) => {
    group.slots.forEach((slot) => {
      const matched = sourcePlayers.find(
        (player) => !used.has(player.name) && slot.allowed.some((allowed) => player.positions.includes(allowed))
      );
      state[slot.key] = matched ?? null;
      if (matched) used.add(matched.name);
    });
  });

  return state;
};

const buildRuleAlignedLineups = (presetName = "安定重視") =>
  Object.fromEntries(Object.keys(ruleRosterConfigs).map((ruleKey) => [ruleKey, createRuleLineupState(ruleKey, presetName)]));

const createBenchState = (type, presetBench = []) =>
    rosterTypeConfigs[type].benchSlots.map((slot, index) => ({
      ...slot,
      player: presetBench[index] ?? null,
    }));

  const [selectedPreset, setSelectedPreset] = useState("安定重視");
  const [rosterType, setRosterType] = useState("season");
  const [isPresetModalOpen, setIsPresetModalOpen] = useState(false);
  const [isRuleSelectModalOpen, setIsRuleSelectModalOpen] = useState(false);
  const [isPlayerModalOpen, setIsPlayerModalOpen] = useState(false);
  const [isOverwriteConfirmOpen, setIsOverwriteConfirmOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [playerSearch, setPlayerSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("すべて");
  const [sortMode, setSortMode] = useState("名前の昇順");
  const [teamLineup, setTeamLineup] = useState({ ...presetTemplates["安定重視"].lineup });
  const [benchSlots, setBenchSlots] = useState(() => createBenchState("season", presetTemplates["安定重視"].bench));
  const [ruleAlignedLineups, setRuleAlignedLineups] = useState(() => buildRuleAlignedLineups("安定重視"));
  const [savedTeamState, setSavedTeamState] = useState({
    selectedPreset: "安定重視",
    rosterType: "season",
    selectedRuleType: "Yahoo",
    teamDisplayMode: "standard",
    teamLineup: { ...presetTemplates["安定重視"].lineup },
    benchSlots: createBenchState("season", presetTemplates["安定重視"].bench),
    ruleAlignedLineups: buildRuleAlignedLineups("安定重視"),
    savedAtLabel: "初期作成済み",
  });

  const activeTemplate = presetTemplates[selectedPreset] ?? presetTemplates["カスタム"];
  const hasUnsavedChanges = useMemo(
    () =>
      JSON.stringify({ selectedPreset, rosterType, selectedRuleType, teamDisplayMode, teamLineup, benchSlots, ruleAlignedLineups }) !==
      JSON.stringify({
        selectedPreset: savedTeamState.selectedPreset,
        rosterType: savedTeamState.rosterType,
        selectedRuleType: savedTeamState.selectedRuleType,
        teamDisplayMode: savedTeamState.teamDisplayMode,
        teamLineup: savedTeamState.teamLineup,
        benchSlots: savedTeamState.benchSlots,
        ruleAlignedLineups: savedTeamState.ruleAlignedLineups,
      }),
    [selectedPreset, rosterType, selectedRuleType, teamDisplayMode, teamLineup, benchSlots, ruleAlignedLineups, savedTeamState]
  );
  const activeRosterType = rosterTypeConfigs[rosterType];
  const teamFilterOptions = ["すべて", "巨人", "阪神", "DeNA", "広島", "ヤクルト", "中日", "ソフトバンク", "日本ハム", "ロッテ", "楽天", "オリックス", "西武"];
  const positionLegend = [
    { short: "C", label: "捕手" },
    { short: "1B", label: "一塁手" },
    { short: "2B", label: "二塁手" },
    { short: "3B", label: "三塁手" },
    { short: "SS", label: "遊撃手" },
    { short: "OF", label: "外野手" },
    { short: "SP", label: "先発投手" },
    { short: "P", label: "投手枠" },
    { short: "INF", label: "内野手枠" },
    { short: "UTIL", label: "野手なら入れられる汎用枠" },
  ];

  const filteredPlayers = useMemo(() => {
    if (!editingSlot) return [];

    const search = playerSearch.trim();

    return playerPool
      .filter((player) => {
        const matchesPosition = editingSlot.allowed.some((allowed) => player.positions.includes(allowed));
        const matchesSearch = search === "" || player.name.includes(search);
        const matchesTeam = teamFilter === "すべて" || player.team === teamFilter;
        return matchesPosition && matchesSearch && matchesTeam;
      })
      .sort((a, b) => {
        if (sortMode === "名前の降順") {
          return b.name.localeCompare(a.name, "ja");
        }
        if (sortMode === "背番号順") {
          return a.number - b.number;
        }
        return a.name.localeCompare(b.name, "ja");
      });
  }, [editingSlot, playerSearch, teamFilter, sortMode]);

  const applyPreset = (presetName, type = rosterType) => {
    const preset = presetTemplates[presetName];
    setSelectedPreset(presetName);
    setTeamLineup({ ...preset.lineup });
    setBenchSlots(createBenchState(type, preset.bench));
    setRuleAlignedLineups(buildRuleAlignedLineups(presetName));
    setIsPresetModalOpen(false);
  };

  const handleRosterTypeChange = (type) => {
    setRosterType(type);
    const preset = presetTemplates[selectedPreset] ?? presetTemplates["カスタム"];
    setBenchSlots(createBenchState(type, preset.bench));
  };

  const openPlayerModal = (slot) => {
    setEditingSlot(slot);
    setPlayerSearch("");
    setTeamFilter("すべて");
    setSortMode("名前の昇順");
    setIsPlayerModalOpen(true);
  };

  const addPlayerToTeam = (player) => {
    if (!editingSlot) return;

    if (editingSlot.area === "field") {
      setTeamLineup((prev) => ({
        ...prev,
        [editingSlot.key]: player,
      }));
    } else if (editingSlot.area === "bench") {
      setBenchSlots((prev) => prev.map((slot, index) => (index === editingSlot.index ? { ...slot, player } : slot)));
    } else if (editingSlot.area === "rule") {
      setRuleAlignedLineups((prev) => ({
        ...prev,
        [editingSlot.ruleKey]: {
          ...prev[editingSlot.ruleKey],
          [editingSlot.key]: player,
        },
      }));
    }

    setIsPlayerModalOpen(false);
    setEditingSlot(null);
  };

  const openTeamRoster = (team) => {
    setSelectedTeam(team);
    setCurrentPage("teamRoster");
  };

  const openPlayerDetail = (name) => {
    const playerTeam = findPlayerBase(name)?.team ?? playerProfileData[name]?.team ?? selectedTeam;
    setSelectedTeam(playerTeam);
    setSelectedPlayer(name);
    setPlayerActionMessage("");
    setSelectedPlayerStatsView("current");
    setCurrentPage("playerDetail");
  };

  const openGameDetail = (game) => {
    setSelectedGameId(`${game.away}-${game.home}`);
    setCurrentPage("gameDetail");
  };

  const openTeamCreationFlow = () => {
    setPendingRuleType(selectedRuleType);
    setIsRuleSelectModalOpen(true);
  };

  const handleRuleCardSelect = (ruleKey) => {
    setPendingRuleType(ruleKey);
  };

  const handleRuleSelection = (ruleKey) => {
    setSelectedRuleType(ruleKey);
    setPendingRuleType(ruleKey);
    setIsRuleSelectModalOpen(false);
    setIsPresetModalOpen(true);
  };

  const handleRuleSelectionLater = () => {
    setPendingRuleType(selectedRuleType);
    setIsRuleSelectModalOpen(false);
    setIsPresetModalOpen(true);
  };

  const handleBackToRuleSelection = () => {
    setPendingRuleType(selectedRuleType);
    setIsPresetModalOpen(false);
    setIsRuleSelectModalOpen(true);
  };

  const handleSaveTeam = () => {
    if (!hasUnsavedChanges) return;
    setIsOverwriteConfirmOpen(true);
  };

  const confirmOverwriteTeam = () => {
    setSavedTeamState({
      selectedPreset,
      rosterType,
      selectedRuleType,
      teamDisplayMode,
      teamLineup: JSON.parse(JSON.stringify(teamLineup)),
      benchSlots: JSON.parse(JSON.stringify(benchSlots)),
      ruleAlignedLineups: JSON.parse(JSON.stringify(ruleAlignedLineups)),
      savedAtLabel: "さっき保存済み",
    });
    setIsOverwriteConfirmOpen(false);
  };

  const cancelOverwriteTeam = () => {
    setIsOverwriteConfirmOpen(false);
  };

  const openSubscriptionPage = () => {
    setIsOverwriteConfirmOpen(false);
    setCurrentPage("subscription");
  };

  const selectedTeamData = teamRosterData[selectedTeam] ?? teamRosterData["阪神"];
  const selectedPlayerProfile = getPlayerProfile(selectedPlayer);
  const selectedPlayerFs = getPlayerFsSummary(selectedPlayerProfile);
  const selectedPlayerSchedule = getPlayerScheduleInfo(selectedPlayerProfile.name);
  const selectedPlayerAdvanced = getPlayerAdvancedStats(selectedPlayerProfile);
  const selectedPlayerScoringImpact = getPlayerScoringImpact(selectedPlayerProfile);
  const statLabelAlias = { "2B": "二塁打", "3B": "三塁打", "TB": "塁打" };
  const hitterSummaryOrder = ["打率", "出塁率", "長打率", "得点", "盗塁", "OPS"];
  const pitcherSummaryOrder = ["防御率", "WHIP", "奪三振", "QS率", "投球回", "K/9"];
  const hitterStatOrder = ["打率", "試合", "打席", "打数", "安打", "2B", "3B", "本塁打", "TB", "打点", "得点", "三振", "四球", "死球", "盗塁", "出塁率", "長打率", "OPS"];
  const pitcherStatOrder = ["防御率", "登板", "勝利", "敗戦", "投球回", "奪三振", "被安打", "与四球", "自責点", "セーブ", "ホールド", "QS", "QS率", "WHIP", "K/9"];
  const activeSummaryOrder = selectedPlayerProfile.isPitcher ? pitcherSummaryOrder : hitterSummaryOrder;
  const activeStatOrder = selectedPlayerProfile.isPitcher ? pitcherStatOrder : hitterStatOrder;
  const selectedPlayerSummaryItems = [...selectedPlayerAdvanced.summary].sort((a, b) => {
    const indexA = activeSummaryOrder.indexOf(a.label);
    const indexB = activeSummaryOrder.indexOf(b.label);
    return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
  });
  const selectedPlayerStatItems = Array.from(
    new Map(selectedPlayerAdvanced.statGroups.flatMap((group) => group.items).map((item) => [item.label, item])).values()
  ).sort((a, b) => {
    const indexA = activeStatOrder.indexOf(a.label);
    const indexB = activeStatOrder.indexOf(b.label);
    return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
  });
  const selectedGame = games.find((game) => `${game.away}-${game.home}` === selectedGameId) ?? games[0];
  const currentRuleRosterConfig = ruleRosterConfigs[selectedRuleType];
  const currentRuleAlignedLineup = ruleAlignedLineups[selectedRuleType] ?? {};
  const topNavigation = [
    { key: "home", label: "ホーム", page: "home", children: [] },
    {
      key: "games",
      label: "試合",
      page: "schedule",
      children: [
        { label: "今日の試合", page: "schedule", view: "today" },
        { label: "過去3日＋今後予定", page: "schedule", view: "calendar" },
        { label: "編成ヒント", page: "schedule", view: "tips" },
      ],
    },
    {
      key: "players",
      label: "選手",
      page: "players",
      children: [
        { label: "注目選手", page: "players", view: "featured" },
        { label: "選手検索", page: "players", view: "search" },
        { label: "球団別一覧", page: "players", view: "teams" },
      ],
    },
    {
      key: "stats",
      label: "成績",
      page: "rankings",
      children: [
        { label: "成績ランキング", page: "rankings" },
        { label: "順位表", page: "standings" },
      ],
    },
    {
      key: "news",
      label: "ニュース",
      page: "news",
      children: [
        { label: "ニュース一覧", page: "news" },
        { label: "注目ニュース", page: "news" },
        { label: "出場情報", page: "news" },
      ],
    },
    {
      key: "diagnosis",
      label: "AI診断",
      page: "diagnosis",
      children: [
        { label: "AI診断", page: "diagnosis" },
        { label: "過去の診断結果", page: "diagnosis" },
        { label: "AI予想", page: "diagnosis" },
      ],
    },
    {
      key: "rules",
      label: "ルール",
      page: "rules",
      children: [
        { label: "ルール比較", page: "rules" },
        { label: "用語集", page: "glossary" },
        { label: "FSとは？", page: "fs" },
      ],
    },
    {
      key: "team",
      label: "あなたのチーム",
      page: "team",
      children: [
        { label: "チーム編成", page: "team" },
        { label: "AI診断", page: "diagnosis" },
        { label: "プラン確認", page: "subscription" },
      ],
    },
  ];

  const isNavActive = (key) => {
    switch (key) {
      case "home":
        return currentPage === "home";
      case "games":
        return ["schedule", "gameDetail"].includes(currentPage);
      case "players":
        return ["players", "teamRoster", "playerDetail"].includes(currentPage);
      case "stats":
        return ["rankings", "standings"].includes(currentPage);
      case "news":
        return currentPage === "news";
      case "diagnosis":
        return currentPage === "diagnosis";
      case "rules":
        return ["rules", "glossary", "fs"].includes(currentPage);
      case "team":
        return ["team", "subscription"].includes(currentPage);
      default:
        return false;
    }
  };

  const breadcrumbItems = useMemo(() => {
    switch (currentPage) {
      case "schedule":
        return [
          { label: "ホーム", page: "home" },
          { label: "試合" },
          { label: scheduleView === "today" ? "今日の試合" : scheduleView === "calendar" ? "過去3日＋今後予定" : "編成ヒント" },
        ];
      case "gameDetail":
        return [{ label: "ホーム", page: "home" }, { label: "試合", page: "schedule" }, { label: `${selectedGame.away} vs ${selectedGame.home}` }];
      case "players":
        return [
          { label: "ホーム", page: "home" },
          { label: "選手" },
          { label: playersView === "featured" ? "注目選手" : playersView === "search" ? "選手検索" : "球団別一覧" },
        ];
      case "teamRoster":
        return [{ label: "ホーム", page: "home" }, { label: "選手", page: "players" }, { label: selectedTeam }];
      case "playerDetail":
        return [{ label: "ホーム", page: "home" }, { label: "選手", page: "players" }, { label: selectedTeam, page: "teamRoster" }, { label: selectedPlayer }];
      case "rankings":
        return [{ label: "ホーム", page: "home" }, { label: "成績" }, { label: "成績ランキング" }];
      case "standings":
        return [{ label: "ホーム", page: "home" }, { label: "成績", page: "rankings" }, { label: "順位表" }];
      case "news":
        return [{ label: "ホーム", page: "home" }, { label: "ニュース" }];
      case "rules":
        return [{ label: "ホーム", page: "home" }, { label: "ルール" }];
      case "glossary":
        return [{ label: "ホーム", page: "home" }, { label: "ルール", page: "rules" }, { label: "用語集" }];
      case "fs":
        return [{ label: "ホーム", page: "home" }, { label: "ルール", page: "rules" }, { label: "FSとは？" }];
      case "team":
        return [{ label: "ホーム", page: "home" }, { label: "あなたのチーム" }];
      case "diagnosis":
        return [{ label: "ホーム", page: "home" }, { label: "あなたのチーム", page: "team" }, { label: "AI診断" }];
      case "subscription":
        return [{ label: "ホーム", page: "home" }, { label: "あなたのチーム", page: "team" }, { label: "プラン確認" }];
      case "home":
      default:
        return [{ label: "ホーム" }];
    }
  }, [currentPage, scheduleView, playersView, selectedGame, selectedPlayer, selectedTeam]);

  const openTopNavTarget = (page, view) => {
    setCurrentPage(page);
    if (page === "schedule" && view) setScheduleView(view);
    if (page === "players" && view) setPlayersView(view);
  };

  const selectedGameFeatured = featuredPlayers.filter((player) => [selectedGame.home, selectedGame.away].includes(player.team));
  const selectedGameRisky = riskyPlayers.filter((player) => [selectedGame.home, selectedGame.away].includes(player.team));
  const selectedGameRosterHits = [
    ...Object.values(teamLineup).filter(Boolean),
    ...benchSlots.map((slot) => slot.player).filter(Boolean),
  ].filter((player) => [selectedGame.home, selectedGame.away].includes(player.team));

  const teamDiagnosisPlayers = Array.from(
    new Map([...Object.values(teamLineup).filter(Boolean), ...benchSlots.map((slot) => slot.player).filter(Boolean)].map((player) => [player.name, player])).values()
  );
  const teamDiagnosisNameSet = new Set(teamDiagnosisPlayers.map((player) => player.name));
  const teamDiagnosisInsights = {
    starterBatters: aiDiagnosisData.recommendedBatters.filter((item) => teamDiagnosisNameSet.has(item.player)),
    starterPitchers: aiDiagnosisData.recommendedPitchers.filter((item) => teamDiagnosisNameSet.has(item.player)),
    bench: aiDiagnosisData.bench.filter((item) => teamDiagnosisNameSet.has(item.player)),
    sit: aiDiagnosisData.sit.filter((item) => teamDiagnosisNameSet.has(item.player)),
    missingCore: [...aiDiagnosisData.recommendedBatters, ...aiDiagnosisData.recommendedPitchers].filter((item) => !teamDiagnosisNameSet.has(item.player)),
  };
  const teamDiagnosisScore = Math.max(
    0,
    Math.min(
      100,
      68 + teamDiagnosisInsights.starterBatters.length * 8 + teamDiagnosisInsights.starterPitchers.length * 10 + teamDiagnosisInsights.bench.length * 4 - teamDiagnosisInsights.sit.length * 9 - teamDiagnosisInsights.missingCore.length * 5
    )
  );
  const teamDiagnosisLabel = teamDiagnosisScore >= 86 ? "かなり噛み合っている" : teamDiagnosisScore >= 75 ? "概ね良い形" : teamDiagnosisScore >= 62 ? "微調整したい" : "見直し余地あり";
  const teamDiagnosisSummary =
    teamDiagnosisInsights.sit.length > 0
      ? "見送り候補が入っているため、確定後に差し替え候補を見たい状態です。"
      : teamDiagnosisInsights.missingCore.length > 1
        ? "主力候補の取りこぼしがあるので、先発野手か先発投手をもう一段寄せたいです。"
        : "スタメン推奨と先発投手推奨がある程度入っており、仮編成としては形になっています。";

  const addSelectedPlayerToTeam = () => {
    const base = findPlayerBase(selectedPlayerProfile.name);
    if (!base) {
      setPlayerActionMessage("この選手はまだチーム追加の対象データを準備中です。");
      return;
    }

    if (teamDisplayMode === "rule") {
      const ruleSlots = currentRuleRosterConfig.groups.flatMap((group) => group.slots);
      const matchingRuleSlots = ruleSlots.filter((slot) => slot.allowed.some((allowed) => base.positions.includes(allowed)));
      const emptyRuleSlot = matchingRuleSlots.find((slot) => !currentRuleAlignedLineup[slot.key]);

      if (emptyRuleSlot) {
        setRuleAlignedLineups((prev) => ({
          ...prev,
          [selectedRuleType]: {
            ...prev[selectedRuleType],
            [emptyRuleSlot.key]: base,
          },
        }));
        setPlayerActionMessage(`${selectedPlayerProfile.name}を${emptyRuleSlot.label}に追加しました。`);
        return;
      }

      if (matchingRuleSlots[0]) {
        setRuleAlignedLineups((prev) => ({
          ...prev,
          [selectedRuleType]: {
            ...prev[selectedRuleType],
            [matchingRuleSlots[0].key]: base,
          },
        }));
        setPlayerActionMessage(`${selectedPlayerProfile.name}を${matchingRuleSlots[0].label}に上書き追加しました。`);
        return;
      }
    }

    const matchingFieldSlots = fieldSlots.filter((slot) => slot.allowed.some((allowed) => base.positions.includes(allowed)));
    const emptyFieldSlot = matchingFieldSlots.find((slot) => !teamLineup[slot.key]);
    if (emptyFieldSlot) {
      setTeamLineup((prev) => ({ ...prev, [emptyFieldSlot.key]: base }));
      setPlayerActionMessage(`${selectedPlayerProfile.name}を${emptyFieldSlot.label}に追加しました。`);
      return;
    }

    const emptyBenchIndex = benchSlots.findIndex((slot) => !slot.player && slot.allowed.some((allowed) => base.positions.includes(allowed)));
    if (emptyBenchIndex !== -1) {
      setBenchSlots((prev) => prev.map((slot, index) => (index === emptyBenchIndex ? { ...slot, player: base } : slot)));
      setPlayerActionMessage(`${selectedPlayerProfile.name}を${benchSlots[emptyBenchIndex].label}に追加しました。`);
      return;
    }

    if (matchingFieldSlots[0]) {
      setTeamLineup((prev) => ({ ...prev, [matchingFieldSlots[0].key]: base }));
      setPlayerActionMessage(`${selectedPlayerProfile.name}を${matchingFieldSlots[0].label}に上書き追加しました。`);
      return;
    }

    setPlayerActionMessage("追加できる枠がありません。プリセットや型を見直してください。");
  };

  const renderRuleAlignedRosterBoard = () => (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#10161D] p-4">
        <div className="text-sm font-semibold text-lime-300">{currentRuleRosterConfig.title}</div>
        <p className="mt-2 text-sm leading-6 text-slate-300">{currentRuleRosterConfig.description}</p>
      </div>
      {currentRuleRosterConfig.groups.map((group) => (
        <section key={`${selectedRuleType}-${group.title}`} className="rounded-2xl bg-[#10161D] p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-slate-100">{group.title}</div>
            <div className="text-xs text-slate-500">{group.slots.length}枠</div>
          </div>
          <div className={`mt-4 ${getRuleSlotGridClass(group.slots.length)}`}>
            {group.slots.map((slot) => {
              const player = currentRuleAlignedLineup[slot.key];
              return (
                <button
                  key={`${selectedRuleType}-${slot.key}`}
                  type="button"
                  onClick={() => openPlayerModal({ area: "rule", ruleKey: selectedRuleType, ...slot })}
                  className={`rounded-2xl border p-4 text-left transition ${player ? "border-lime-400/40 bg-[#0F141B]" : "border-slate-800 bg-[#0F141B] hover:border-lime-400/40"}`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{slot.label}</div>
                  <div className="mt-2 text-sm font-bold text-slate-100">{player?.name ?? "追加"}</div>
                  <div className="mt-1 text-xs text-slate-500">{player?.team ?? slot.allowed.join("/")}</div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );

  const playersIndexList = useMemo(() => {
    const search = playersSearch.trim();
    return playerPool
      .filter((player) => {
        const matchesSearch = search === "" || player.name.includes(search);
        const matchesTeam = playersTeamFilter === "すべて" || player.team === playersTeamFilter;
        const matchesPosition =
          playersPositionFilter === "すべて" ||
          (playersPositionFilter === "投手" && player.positions.includes("SP")) ||
          (playersPositionFilter === "捕手" && player.positions.includes("C")) ||
          (playersPositionFilter === "内野手" && player.positions.some((pos) => ["1B", "2B", "3B", "SS"].includes(pos))) ||
          (playersPositionFilter === "外野手" && player.positions.includes("OF"));
        return matchesSearch && matchesTeam && matchesPosition;
      })
      .sort((a, b) => a.name.localeCompare(b.name, "ja"));
  }, [playersSearch, playersTeamFilter, playersPositionFilter]);

  const renderPlayersIndexPage = () => {
    const playerSectionTabs = [
      { key: "featured", label: "注目選手" },
      { key: "search", label: "選手検索" },
      { key: "teams", label: "球団別一覧" },
    ];

    return (
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
          <div className="mb-2 text-sm font-medium text-lime-200/80">チームから探す、選手から見る</div>
          <h2 className="text-2xl font-bold md:text-4xl">選手一覧</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            入口を3つに分けています。注目選手から入る、名前で直接探す、球団別で一覧から追う、のどれでも迷わず進める構成です。
          </p>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-4 shadow-sm md:p-6">
          <div className="flex flex-wrap gap-3">
            {playerSectionTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPlayersView(tab.key)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${playersView === tab.key ? "bg-lime-400 text-slate-950" : "bg-[#10161D] text-slate-300 hover:bg-[#18212B]"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6">
          {playersView === "featured" && (
            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-lime-300">すぐ見る</div>
                  <h3 className="mt-1 text-xl font-bold">注目・要注意・ランキングから探す</h3>
                </div>
                <div className="text-sm text-slate-500">名前を押すと個人ページへ</div>
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                  <div className="mb-3 text-sm font-semibold text-lime-300">今日の注目選手</div>
                  <div className="space-y-2">
                    {featuredPlayers.map((player) => (
                      <article key={player.name} className="rounded-2xl border border-slate-800 p-4">
                        <button type="button" onClick={() => openPlayerDetail(player.name)} className="font-semibold text-lime-300 hover:underline">{player.name}</button>
                        <p className="mt-1 text-sm text-slate-500">{player.team} / {player.pos}</p>
                        <p className="mt-3 text-sm leading-6 text-slate-300">{player.reason}</p>
                      </article>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                  <div className="mb-3 text-sm font-semibold text-yellow-200">今日の要注意選手</div>
                  <div className="space-y-2">
                    {riskyPlayers.map((player) => (
                      <article key={player.name} className="rounded-2xl border border-slate-800 p-4">
                        <button type="button" onClick={() => openPlayerDetail(player.name)} className="font-semibold text-lime-300 hover:underline">{player.name}</button>
                        <p className="mt-1 text-sm text-slate-500">{player.team} / {player.pos}</p>
                        <p className="mt-3 text-sm leading-6 text-slate-300">{player.reason}</p>
                      </article>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                  <div className="mb-3 text-sm font-semibold text-lime-300">成績ランキング上位</div>
                  <div className="space-y-2">
                    {leaders.map((item) => (
                      <div key={`players-leader-${item.label}`} className="flex items-center justify-between gap-3 text-sm">
                        <button type="button" onClick={() => openPlayerDetail(item.player)} className="text-left font-medium text-lime-300 hover:underline">
                          {item.player}
                        </button>
                        <span className="text-slate-500">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {playersView === "search" && (
            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="mb-4">
                <div className="text-sm font-semibold text-lime-300">直接探す</div>
                <h3 className="mt-1 text-xl font-bold">選手検索</h3>
              </div>
              <div className="grid gap-3 lg:grid-cols-[1.3fr_0.8fr_0.8fr]">
                <input
                  value={playersSearch}
                  onChange={(event) => setPlayersSearch(event.target.value)}
                  placeholder="選手名で検索"
                  className="w-full rounded-2xl border border-slate-800 bg-[#10161D] px-4 py-3 text-sm text-slate-100 outline-none focus:border-lime-400"
                />
                <select
                  value={playersTeamFilter}
                  onChange={(event) => setPlayersTeamFilter(event.target.value)}
                  className="rounded-2xl border border-slate-800 bg-[#10161D] px-4 py-3 text-sm text-slate-100 outline-none focus:border-lime-400"
                >
                  {teamFilterOptions.map((option) => (
                    <option key={`players-team-${option}`} value={option}>{option}</option>
                  ))}
                </select>
                <select
                  value={playersPositionFilter}
                  onChange={(event) => setPlayersPositionFilter(event.target.value)}
                  className="rounded-2xl border border-slate-800 bg-[#10161D] px-4 py-3 text-sm text-slate-100 outline-none focus:border-lime-400"
                >
                  {["すべて", "投手", "捕手", "内野手", "外野手"].map((option) => (
                    <option key={`players-pos-${option}`} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {playersIndexList.slice(0, 12).map((player) => (
                  <article key={`players-index-${player.name}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <button type="button" onClick={() => openPlayerDetail(player.name)} className="text-left font-semibold text-lime-300 hover:underline">
                          {player.name}
                        </button>
                        <div className="mt-1 text-sm text-slate-500">{player.team} / {player.positions.join(", ")} / #{player.number}</div>
                      </div>
                      <span className="rounded-full bg-[#0F141B] px-3 py-1 text-xs font-semibold text-slate-400">{player.type}</span>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-4 text-sm text-slate-500">{playersIndexList.length}人ヒット中。まずは上位12人を表示しています。</div>
            </section>
          )}

          {playersView === "teams" && (
            <>
              <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
                <div className="text-sm font-semibold text-lime-300">CENTRAL LEAGUE</div>
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {teamDirectory.central.map((team) => (
                    <button
                      key={team.short}
                      type="button"
                      onClick={() => openTeamRoster(team.short)}
                      className="rounded-3xl border border-slate-800 bg-[#131A22] p-5 text-left transition hover:border-lime-400/50 hover:bg-[#10161D]"
                    >
                      <div className="text-lg font-bold text-slate-100">{team.name}</div>
                      <div className="mt-2 text-sm text-slate-500">監督 {team.manager}</div>
                      <div className="mt-4 text-sm font-medium text-lime-300">選手一覧を見る</div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
                <div className="text-sm font-semibold text-lime-300">PACIFIC LEAGUE</div>
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {teamDirectory.pacific.map((team) => (
                    <button
                      key={team.short}
                      type="button"
                      onClick={() => openTeamRoster(team.short)}
                      className="rounded-3xl border border-slate-800 bg-[#131A22] p-5 text-left transition hover:border-lime-400/50 hover:bg-[#10161D]"
                    >
                      <div className="text-lg font-bold text-slate-100">{team.name}</div>
                      <div className="mt-2 text-sm text-slate-500">監督 {team.manager}</div>
                      <div className="mt-4 text-sm font-medium text-lime-300">選手一覧を見る</div>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>
    );
  };

  const renderTeamRosterPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button type="button" onClick={() => setCurrentPage("players")} className="text-sm font-medium text-lime-300">← 選手一覧に戻る</button>
            <h2 className="mt-2 text-2xl font-bold md:text-4xl">{selectedTeam} 2026年度 選手一覧</h2>
            <p className="mt-2 text-sm text-slate-500">監督 {selectedTeamData.manager.name} / No.{selectedTeamData.manager.number}</p>
          </div>
          <div className="rounded-2xl bg-[#0F141B] px-4 py-3 text-sm text-slate-400">投手・捕手・内野手・外野手ごとに確認</div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {["投手", "捕手", "内野手", "外野手"].map((tab) => (
            <span key={tab} className="rounded-full bg-lime-400/8 px-3 py-2 text-sm font-medium text-lime-300">{tab}</span>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6">
        {[
          { title: "投手", rows: selectedTeamData.pitchers },
          { title: "捕手", rows: selectedTeamData.catchers },
          { title: "内野手", rows: selectedTeamData.infielders },
          { title: "外野手", rows: selectedTeamData.outfielders },
        ].map((section) => (
          <section key={section.title} className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-xl font-bold">{section.title}</h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800">
              <div className="grid grid-cols-[72px_1fr_120px] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
                <div>No.</div>
                <div>選手名</div>
                <div>区分</div>
              </div>
              {section.rows.map((row) => (
                <div key={`${section.title}-${row.name}`} className="grid grid-cols-[72px_1fr_120px] items-center border-t border-slate-800/70 px-4 py-3 text-sm">
                  <div className="font-medium text-slate-500">{row.number}</div>
                  <button type="button" onClick={() => openPlayerDetail(row.name)} className="text-left font-semibold text-lime-300 hover:underline">{row.name}</button>
                  <div className="text-slate-400">{row.role}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );

  const renderPlayerDetailPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.8fr]">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <button type="button" onClick={() => setCurrentPage("teamRoster")} className="text-sm font-medium text-lime-300">← {selectedPlayerProfile.team}の選手一覧に戻る</button>
          <div className="mt-4 grid gap-6 md:grid-cols-[160px_1fr] md:items-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-[#0F141B] text-4xl font-bold text-slate-400">{selectedPlayerProfile.number}</div>
            <div>
              <div className="text-sm font-semibold text-lime-300">{selectedPlayerProfile.team}</div>
              <h2 className="mt-1 text-3xl font-bold">{selectedPlayerProfile.name}</h2>
              <div className="mt-2 text-sm text-slate-500">{selectedPlayerProfile.kana}</div>
              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">ポジション: {selectedPlayerProfile.position}</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">投打: {selectedPlayerProfile.handed}</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">身長/体重: {selectedPlayerProfile.hw}</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">生年月日: {selectedPlayerProfile.birthday}</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300 md:col-span-2 xl:col-span-1">経歴: {selectedPlayerProfile.career}</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">ドラフト: {selectedPlayerProfile.draft}</div>
              </div>
            </div>
          </div>
        </section>

        <aside className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="text-sm font-semibold text-lime-300">今日の評価</div>
          <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-[#10161D] p-4">
            <div>
              <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${selectedPlayerFs.label === "要注意" ? "bg-yellow-300/10 text-yellow-200" : "bg-lime-400/10 text-lime-300"}`}>
                {selectedPlayerFs.label}
              </div>
              <div className="mt-3 text-sm leading-6 text-slate-300">{selectedPlayerFs.note}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">今日の評価値</div>
              <div className="mt-2 text-3xl font-bold text-lime-300">{selectedPlayerFs.score}</div>
              <div className="text-xs text-slate-500">/ 100</div>
            </div>
          </div>
          <button type="button" onClick={addSelectedPlayerToTeam} className="mt-4 w-full rounded-2xl bg-lime-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-300">
            あなたのチームに加える
          </button>
          {playerActionMessage && <div className="mt-3 text-sm text-lime-300">{playerActionMessage}</div>}
        </aside>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-lime-300">成績</div>
            <h3 className="mt-1 text-xl font-bold">今シーズンと年度別を切り替えて見る</h3>
          </div>
          <div className="inline-flex rounded-2xl bg-[#10161D] p-1">
            <button
              type="button"
              onClick={() => setSelectedPlayerStatsView("current")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${selectedPlayerStatsView === "current" ? "bg-lime-400 text-slate-950" : "text-slate-300 hover:text-slate-100"}`}
            >
              今シーズン
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlayerStatsView("yearly")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${selectedPlayerStatsView === "yearly" ? "bg-lime-400 text-slate-950" : "text-slate-300 hover:text-slate-100"}`}
            >
              年度別
            </button>
          </div>
        </div>

        {selectedPlayerStatsView === "current" ? (
          <div className="mt-4 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
              {selectedPlayerSummaryItems.map((item) => (
                <article key={`${selectedPlayerProfile.name}-summary-${item.label}`} className="rounded-2xl bg-[#10161D] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</div>
                  <div className={`mt-2 text-2xl font-bold ${item.accent ? "text-lime-300" : "text-slate-100"}`}>{item.value}</div>
                </article>
              ))}
            </div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-3 ${selectedPlayerProfile.isPitcher ? "xl:grid-cols-5" : "xl:grid-cols-6"}`}>
                {selectedPlayerStatItems.map((item) => (
                  <div
                    key={`${selectedPlayerProfile.name}-stat-${item.label}`}
                    className="rounded-xl bg-[#0F141B] px-3 py-3"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{statLabelAlias[item.label] ?? item.label}</div>
                    <div className={`mt-1 text-base font-bold ${item.label === "OPS" ? "text-lime-300" : "text-slate-100"}`}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-6">
            {selectedPlayerProfile.isPitcher && (
              <section className="rounded-2xl bg-[#10161D] p-5">
                <h4 className="text-lg font-bold">投手成績</h4>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-800">
                  <div className="min-w-[1160px]">
                    <div className="grid grid-cols-[80px_80px_70px_60px_60px_60px_70px_90px_80px_80px_80px_80px_80px_70px] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
                      <div>年度</div><div>所属</div><div>登板</div><div>勝</div><div>敗</div><div>SV</div><div>HLD</div><div>防御率</div><div>WHIP</div><div>投球回</div><div>奪三振</div><div>被安打</div><div>与四球</div><div>QS</div>
                    </div>
                    {selectedPlayerProfile.pitching.map((row) => (
                      <div key={`${selectedPlayerProfile.name}-${row.year}-pitch`} className="grid grid-cols-[80px_80px_70px_60px_60px_60px_70px_90px_80px_80px_80px_80px_80px_70px] border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300">
                        <div>{row.year}</div><div>{row.team}</div><div>{row.games}</div><div>{row.win}</div><div>{row.lose}</div><div>{row.sv ?? "-"}</div><div>{row.hld ?? "-"}</div><div>{row.era}</div><div>{row.whip ?? "-"}</div><div>{row.innings}</div><div>{row.so}</div><div>{row.hitsAllowed ?? "-"}</div><div>{row.bb ?? "-"}</div><div>{row.qs ?? "-"}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section className="rounded-2xl bg-[#10161D] p-5">
              <h4 className="text-lg font-bold">打者成績</h4>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-800">
                <div className="min-w-[1610px]">
                  <div className="grid grid-cols-[80px_80px_90px_70px_70px_70px_70px_70px_70px_70px_80px_70px_70px_70px_70px_70px_70px_90px_90px_70px] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
                    <div>年度</div><div>所属</div><div>打率</div><div>試合</div><div>打席</div><div>打数</div><div>安打</div><div>二塁打</div><div>三塁打</div><div>本塁打</div><div>塁打</div><div>打点</div><div>得点</div><div>三振</div><div>四球</div><div>死球</div><div>盗塁</div><div>出塁率</div><div>長打率</div><div className="font-bold text-slate-200">OPS</div>
                  </div>
                  {selectedPlayerProfile.batting.map((row) => (
                    <div key={`${selectedPlayerProfile.name}-${row.year}-bat`} className="grid grid-cols-[80px_80px_90px_70px_70px_70px_70px_70px_70px_70px_80px_70px_70px_70px_70px_70px_70px_90px_90px_70px] border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300">
                      <div>{row.year}</div><div>{row.team}</div><div>{row.avg}</div><div>{row.games}</div><div>{row.pa ?? "-"}</div><div>{row.ab ?? "-"}</div><div>{row.hits ?? "-"}</div><div>{row.doubles ?? "-"}</div><div>{row.triples ?? "-"}</div><div>{row.hr}</div><div>{row.tb ?? "-"}</div><div>{row.rbi}</div><div>{row.runs ?? "-"}</div><div>{row.k ?? "-"}</div><div>{row.bb ?? "-"}</div><div>{row.hbp ?? "-"}</div><div>{row.sb}</div><div>{row.obp ?? "-"}</div><div>{row.slg ?? "-"}</div><div className="font-semibold text-slate-100">{row.ops}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </section>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="text-sm font-semibold text-lime-300">今日 / 次回予定</div>
        <h3 className="mt-1 text-xl font-bold">出場・登板の見込み</h3>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl bg-[#10161D] p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">今日の予定</div>
            <div className="mt-2 text-base font-semibold text-slate-100">{selectedPlayerSchedule.today.status}</div>
            <div className="mt-1 text-sm text-slate-500">{selectedPlayerSchedule.today.matchup}</div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{selectedPlayerSchedule.today.note}</p>
          </article>
          <article className="rounded-2xl bg-[#10161D] p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">次回予定</div>
            <div className="mt-2 text-base font-semibold text-slate-100">{selectedPlayerSchedule.next.status}</div>
            <div className="mt-1 text-sm text-slate-500">{selectedPlayerSchedule.next.matchup}</div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{selectedPlayerSchedule.next.note}</p>
          </article>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="text-sm font-semibold text-lime-300">最近の調子</div>
          <h3 className="mt-1 text-xl font-bold">直近の見え方</h3>
          <div className="mt-4 space-y-3">
            {selectedPlayerFs.recentForm.map((item) => (
              <div key={item} className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">{item}</div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="text-sm font-semibold text-lime-300">選ぶ時に見たい情報</div>
          <h3 className="mt-1 text-xl font-bold">左右・場面・環境</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {selectedPlayerAdvanced.splits.map((item) => (
              <article key={`${selectedPlayerProfile.name}-split-${item.label}`} className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</div>
                <div className="mt-2 text-base font-bold text-slate-100">{item.value}</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.note}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="text-sm font-semibold text-lime-300">ゾーン別データ</div>
        <h3 className="mt-1 text-xl font-bold">{selectedPlayerAdvanced.zone.title}</h3>
        <div className="mt-2 text-sm text-slate-500">{selectedPlayerAdvanced.zone.subtitle}</div>
        <div className="mt-4 grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
          <div className="rounded-2xl bg-[#10161D] p-5">
            <div className="grid grid-cols-3 gap-2">
              {selectedPlayerAdvanced.zone.cells.map((cell, index) => (
                <div key={`${selectedPlayerProfile.name}-zone-${index}`} className="rounded-xl bg-[#0F141B] p-3 text-center">
                  <div className="text-sm font-bold text-slate-100">{cell.value}</div>
                  <div className="mt-1 text-[11px] text-slate-500">{cell.sub}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#10161D] p-5">
            {selectedPlayerProfile.isPitcher ? (
              <>
                <div className="text-sm font-semibold text-lime-300">球種別データ</div>
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800">
                  <div className="grid grid-cols-[1.2fr_90px_90px_90px_90px] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
                    <div>球種</div><div>平均球速</div><div>投球割合</div><div>空振り率</div><div>被打率</div>
                  </div>
                  {selectedPlayerAdvanced.arsenal.map((row) => (
                    <div key={`${selectedPlayerProfile.name}-${row.pitch}`} className="grid grid-cols-[1.2fr_90px_90px_90px_90px] border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300">
                      <div className="font-semibold text-slate-100">{row.pitch}</div><div>{row.velocity}</div><div>{row.usage}</div><div>{row.whiff}</div><div>{row.avg}</div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-lime-300">見るポイント</div>
                <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  {selectedPlayerAdvanced.selectionNotes.map((item) => (
                    <div key={`${selectedPlayerProfile.name}-${item}`} className="rounded-2xl bg-[#0F141B] p-4">{item}</div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="text-sm font-semibold text-lime-300">最近6試合</div>
        <h3 className="mt-1 text-xl font-bold">直近のゲームログ</h3>
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800">
          <div className="grid grid-cols-[80px_90px_80px_1.2fr_1fr] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
            <div>日付</div><div>相手</div><div>結果</div><div>成績</div><div>メモ</div>
          </div>
          {selectedPlayerAdvanced.recentGames.map((row) => (
            <div key={`${selectedPlayerProfile.name}-${row.date}-${row.opp}`} className="grid grid-cols-[80px_90px_80px_1.2fr_1fr] border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300">
              <div>{row.date}</div><div>{row.opp}</div><div>{row.result}</div><div className="font-semibold text-slate-100">{row.line}</div><div>{row.note}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="text-sm font-semibold text-lime-300">代替候補の選手</div>
          <h3 className="mt-1 text-xl font-bold">近い役割で見たい選手</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-1 xl:grid-cols-1">
            {selectedPlayerFs.alternatives.map((player) => (
              <article key={`${selectedPlayerProfile.name}-alt-${player.name}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <button type="button" onClick={() => openPlayerDetail(player.name)} className="text-left font-semibold text-lime-300 hover:underline">{player.name}</button>
                    <div className="mt-1 text-sm text-slate-500">{player.team} / {player.positions.join(", ")} / #{player.number}</div>
                  </div>
                  <span className="rounded-full bg-[#0F141B] px-3 py-1 text-xs font-semibold text-slate-400">{player.type}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="text-sm font-semibold text-lime-300">成績ランキングとの関係</div>
          <h3 className="mt-1 text-xl font-bold">ランキング状況</h3>
          <div className="mt-4 space-y-3">
            {selectedPlayerFs.rankingRelations.map((item) => (
              <div key={`${selectedPlayerProfile.name}-${item.label}`} className="flex items-center justify-between rounded-2xl bg-[#10161D] p-4 text-sm">
                <div className="font-semibold text-slate-100">{item.label}</div>
                <div className={`${item.rank === "ランキング外" ? "text-slate-500" : "text-lime-300"}`}>{item.rank}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      </main>
  );

  const renderRankingsPage = () => {
    const leagueData = rankingPageData[selectedRankingLeague];
    const battingCategories = Object.values(leagueData.batting);
    const pitchingCategories = Object.values(leagueData.pitching);

    const renderRankingTable = (category, type) => (
      <section key={`${selectedRankingLeague}-${type}-${category.title}`} className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-lime-300">{type === "batting" ? leagueData.battingTitle : leagueData.pitchingTitle}</div>
            <h3 className="mt-1 text-xl font-bold">{category.title}</h3>
          </div>
          <div className="rounded-full bg-[#0F141B] px-3 py-1 text-xs font-semibold text-slate-400">TOP 5</div>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <div className="min-w-[820px]">
            <div className={`grid ${type === "batting" ? "grid-cols-[70px_1.2fr_repeat(6,minmax(72px,1fr))]" : "grid-cols-[70px_1.2fr_repeat(6,minmax(72px,1fr))]"} bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400`}>
              {category.columns.map((column) => (
                <div key={`${category.title}-${column}`} className={column === "OPS" ? "font-bold text-slate-200" : ""}>{column}</div>
              ))}
            </div>
            {category.rows.map((row) => (
              <div key={`${category.title}-${row.player}-${row.rank}`} className={`grid ${type === "batting" ? "grid-cols-[70px_1.2fr_repeat(6,minmax(72px,1fr))]" : "grid-cols-[70px_1.2fr_repeat(6,minmax(72px,1fr))]"} items-center border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300`}>
                <div className="font-semibold text-slate-500">{row.rank}</div>
                <button type="button" onClick={() => openPlayerDetail(row.player)} className="text-left font-semibold text-lime-300 hover:underline">
                  {row.player}
                  <span className="ml-2 text-xs text-slate-500">({row.team})</span>
                </button>
                {type === "batting" && category.title === "打率" && (
                  <>
                    <div>{row.avg}</div><div>{row.games}</div><div>{row.hr}</div><div>{row.rbi}</div><div>{row.sb}</div><div className="font-semibold text-slate-100">{row.ops}</div>
                  </>
                )}
                {type === "batting" && category.title === "本塁打" && (
                  <>
                    <div>{row.hr}</div><div>{row.games}</div><div>{row.avg}</div><div>{row.rbi}</div><div>{row.sb}</div><div className="font-semibold text-slate-100">{row.ops}</div>
                  </>
                )}
                {type === "batting" && category.title === "打点" && (
                  <>
                    <div>{row.rbi}</div><div>{row.games}</div><div>{row.avg}</div><div>{row.hr}</div><div>{row.sb}</div><div className="font-semibold text-slate-100">{row.ops}</div>
                  </>
                )}
                {type === "batting" && category.title === "盗塁" && (
                  <>
                    <div>{row.sb}</div><div>{row.games}</div><div>{row.avg}</div><div>{row.hr}</div><div>{row.rbi}</div><div className="font-semibold text-slate-100">{row.ops}</div>
                  </>
                )}
                {type === "pitching" && category.title === "防御率" && (
                  <>
                    <div>{row.era}</div><div>{row.games}</div><div>{row.win}</div><div>{row.lose}</div><div>{row.innings}</div><div>{row.so}</div>
                  </>
                )}
                {type === "pitching" && category.title === "勝利" && (
                  <>
                    <div>{row.win}</div><div>{row.games}</div><div>{row.lose}</div><div>{row.era}</div><div>{row.innings}</div><div>{row.so}</div>
                  </>
                )}
                {type === "pitching" && category.title === "奪三振" && (
                  <>
                    <div>{row.so}</div><div>{row.games}</div><div>{row.win}</div><div>{row.lose}</div><div>{row.era}</div><div>{row.innings}</div>
                  </>
                )}
                {type === "pitching" && category.title === "セーブ" && (
                  <>
                    <div>{row.saves}</div><div>{row.games}</div><div>{row.win}</div><div>{row.lose}</div><div>{row.era}</div><div>{row.innings}</div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );

    return (
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
          <div className="mb-2 text-sm font-medium text-lime-200/80">NPB風の個人成績ページを参考に構成</div>
          <h2 className="text-2xl font-bold md:text-4xl">成績ランキング</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            リーグ別に個人打撃成績と個人投手成績を確認できます。各カテゴリの名前を揃え、表形式で上位選手を見て、そのまま選手詳細ページへ移動できます。
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            {Object.entries(rankingPageData).map(([key, league]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedRankingLeague(key)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${selectedRankingLeague === key ? "bg-lime-400 text-slate-950" : "bg-[#0F141B] text-slate-300 hover:bg-[#18212B]"}`}
              >
                {league.label}
              </button>
            ))}
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">打撃カテゴリ</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {battingCategories.map((category) => (
                  <span key={`${selectedRankingLeague}-batting-chip-${category.title}`} className="rounded-full bg-lime-400/8 px-3 py-1 text-xs font-semibold text-lime-300">
                    {category.title}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">投手カテゴリ</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {pitchingCategories.map((category) => (
                  <span key={`${selectedRankingLeague}-pitching-chip-${category.title}`} className="rounded-full bg-lime-400/8 px-3 py-1 text-xs font-semibold text-lime-300">
                    {category.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6">
          {battingCategories.map((category) => renderRankingTable(category, "batting"))}
          {pitchingCategories.map((category) => renderRankingTable(category, "pitching"))}
        </div>
      </main>
    );
  };

  const renderNewsPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
        <div className="mb-2 text-sm font-medium text-lime-200/80">出場情報・予告先発・トレンドを一覧で確認</div>
        <h2 className="text-2xl font-bold md:text-4xl">ニュース一覧</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          編成判断に影響するニュースをまとめて確認できます。まずは出場情報と予告先発、その次に調子やトレンドを見る流れを想定しています。
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="mb-4 flex flex-wrap gap-2">
            {["注目ニュース", "公示/出場情報", "予告先発", "トレンド"].map((tag) => (
              <span key={tag} className="rounded-full bg-lime-400/8 px-3 py-1 text-xs font-semibold text-lime-300">{tag}</span>
            ))}
          </div>
          <div className="space-y-4">
            {news.map((item, index) => (
              <article key={`news-list-${item.title}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-lime-400/10 px-2 py-1 text-xs font-semibold text-lime-300">{item.tag}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {index === 0 && "起用判断に直結しやすいニュース。直前の先発・出場見込みとあわせて確認したい枠です。"}
                  {index === 1 && "スタメンや出場可否に影響する情報を素早く確認したい場面を想定しています。"}
                  {index === 2 && "先発投手を基準にカード全体の性格を読むための入口になる情報です。"}
                  {index === 3 && "短期的な好調・不調の流れを把握し、注目選手の見直しに使う枠です。"}
                </p>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">現在の型</h3>
            <div className="mt-4 rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">{activeRosterType.label}</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{activeRosterType.description}</p>
              <div className="mt-3 text-xs leading-5 text-slate-500">保存するまでは作成中の別案です。保存時に現在のチームへ上書きします。</div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">今日の編成Tips</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
              {activeTemplate.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">今日の情報</h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
                ソフトバンク vs 日本ハムは長打期待が高く、中軸打者を厚めに見たいカードです。球場はみずほPayPayドーム、天候は屋内です。
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
                広島 vs 中日は投手戦寄り。球場はマツダスタジアム、天候は曇り/雨想定で、野手を広く取りすぎない方が安全です。
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
                スタメン未確定の選手がいる場合は、試合開始直前の確認を優先したいです。
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="mb-3 text-sm font-semibold text-lime-300">AI編成診断</div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-bold text-slate-100">今の編成との噛み合い</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{teamDiagnosisSummary}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">診断スコア</div>
                  <div className="mt-1 text-3xl font-bold text-lime-300">{teamDiagnosisScore}</div>
                  <div className="text-xs text-slate-500">/ 100</div>
                </div>
              </div>
              <div className="mt-4 inline-flex rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">{teamDiagnosisLabel}</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">入っている推奨野手</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.starterBatters.length > 0 ? teamDiagnosisInsights.starterBatters.map((item) => item.player).join(" / ") : "まだ反映なし"}</div>
                </div>
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">入っている先発投手推奨</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.starterPitchers.length > 0 ? teamDiagnosisInsights.starterPitchers.map((item) => item.player).join(" / ") : "まだ反映なし"}</div>
                </div>
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300 sm:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">見送り候補として入っている選手</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.sit.length > 0 ? teamDiagnosisInsights.sit.map((item) => item.player).join(" / ") : "なし"}</div>
                </div>
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300 sm:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">まだ入っていない主力候補</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.missingCore.length > 0 ? teamDiagnosisInsights.missingCore.map((item) => item.player).join(" / ") : "主力候補は概ね入っています"}</div>
                </div>
              </div>
              <button type="button" onClick={() => setCurrentPage("diagnosis")} className="mt-4 w-full rounded-2xl bg-lime-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-300">
                詳しい診断を見る
              </button>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">初心者向け チームの組み方</h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-lime-300">1. まずは先発投手から見る</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">その日のカード全体の流れが見えやすくなります。</p>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-lime-300">2. 上位打線を優先する</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">打席数と得点機会が増えやすく、判断が安定します。</p>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-lime-300">3. 要注意選手は直前まで確認</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">不調や相性不安がある選手は、無理に固定しない方が安全です。</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );

  const renderGlossaryPage = () => {
    const normalizedSearch = glossarySearch.trim().toLowerCase();
    const filteredSections = glossarySections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          if (!normalizedSearch) return true;
          const target = `${item.ja} ${item.en} ${item.short ?? ""} ${item.desc}`.toLowerCase();
          return target.includes(normalizedSearch);
        }),
      }))
      .filter((section) => section.items.length > 0);

    const totalGlossaryCount = glossarySections.reduce((sum, section) => sum + section.items.length, 0);
    const filteredGlossaryCount = filteredSections.reduce((sum, section) => sum + section.items.length, 0);

    return (
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
          <button type="button" onClick={() => setCurrentPage("rules")} className="text-sm font-medium text-lime-300">← ルールに戻る</button>
          <h2 className="mt-3 text-2xl font-bold md:text-4xl">用語集</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            FS用語、野球の略語、このサイトで使っている言葉をまとめて確認できます。日本語名（英語名）で並べているので、検索しやすく意味も追いやすい形です。
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
            <div className="rounded-full bg-[#131A22] px-4 py-2">全 {totalGlossaryCount} 語</div>
            <div className="rounded-full bg-[#131A22] px-4 py-2">表示中 {filteredGlossaryCount} 語</div>
          </div>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="text-sm font-semibold text-lime-300">検索</div>
              <h3 className="mt-1 text-xl font-bold">日本語でも英語でも探せる</h3>
            </div>
            <input
              value={glossarySearch}
              onChange={(event) => setGlossarySearch(event.target.value)}
              placeholder="例: ヘッドトゥヘッド / Head to Head / SS / OPS"
              className="w-full rounded-2xl border border-slate-800 bg-[#10161D] px-4 py-3 text-sm text-slate-100 outline-none focus:border-lime-400"
            />
          </div>
        </section>

        <div className="mt-8 grid gap-6">
          {filteredSections.map((section) => (
            <section key={section.key} className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-lime-300">{section.title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{section.description}</p>
                </div>
                <div className="rounded-full bg-[#10161D] px-3 py-1 text-xs font-semibold text-slate-400">{section.items.length}語</div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {section.items.map((item) => (
                  <article key={`${section.key}-${item.ja}-${item.en}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                    <div className="text-sm font-semibold text-slate-100">{item.ja}（{item.en}）</div>
                    {item.short && <div className="mt-2 text-xs font-semibold text-lime-300">略称: {item.short}</div>}
                    <p className="mt-3 text-sm leading-6 text-slate-300">{item.desc}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    );
  };

  const renderRulesPage = () => {
    const selectedRule = rulesPageData[selectedRuleType];
    const selectedRuleMeta = rulesQuickMeta[selectedRuleType];

    return (
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
          <div className="mb-2 text-sm font-medium text-lime-200/80">参加先によって変わるルールを比較しやすく整理</div>
          <h2 className="text-2xl font-bold md:text-4xl">ルール</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            FUNPICKは大会そのものを運営する場ではなく、予想支援と情報整理のためのサイトです。ここでは、実際に遊ぶ開催サイトの主要ルールを比較しながら見やすく確認できます。
          </p>
          <button
            type="button"
            onClick={() => setCurrentPage("glossary")}
            className="mt-4 inline-flex rounded-full border border-lime-400/30 px-4 py-2 text-sm font-semibold text-lime-300 hover:bg-lime-400/10"
          >
            用語集を見る
          </button>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="flex flex-wrap gap-3">
            {Object.entries(rulesPageData).map(([key, rule]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedRuleType(key)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${selectedRuleType === key ? "bg-lime-400 text-slate-950" : "bg-[#0F141B] text-slate-300 hover:bg-[#18212B]"}`}
              >
                {rule.label}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
          <section className="space-y-6">
            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-lime-300">{selectedRule.label}</div>
                  <h3 className="mt-1 text-2xl font-bold">{selectedRule.format}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedRuleMeta.tags.map((tag) => (
                    <span key={`${selectedRuleType}-${tag}`} className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{selectedRuleMeta.summary}</p>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="text-sm font-semibold text-lime-300">3行でわかる</div>
              <h3 className="mt-1 text-xl font-bold">まずはここをチェック</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {selectedRuleMeta.highlights.map((item) => (
                  <div key={`${selectedRuleType}-${item}`} className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="text-sm font-semibold text-lime-300">比較表</div>
              <h3 className="mt-1 text-xl font-bold">主要ルールの違いを一気に見る</h3>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-800">
                <div className="min-w-[920px]">
                  <div className="grid grid-cols-[180px_180px_220px_220px_1fr] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
                    <div>ルール</div>
                    <div>形式</div>
                    <div>採点</div>
                    <div>DH / Util</div>
                    <div>向いている人</div>
                  </div>
                  {Object.entries(rulesPageData).map(([key, rule]) => (
                    <div key={`rule-compare-${key}`} className="grid grid-cols-[180px_180px_220px_220px_1fr] items-start border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300">
                      <div className="font-semibold text-slate-100">{rule.label}</div>
                      <div>{rule.format}</div>
                      <div>{rule.scoring}</div>
                      <div>{rule.dh}</div>
                      <div>{rulesQuickMeta[key].bestFor}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="text-sm font-semibold text-lime-300">ルールの見どころ</div>
              <h3 className="mt-1 text-xl font-bold">何が違うのかを分けて確認</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl bg-[#10161D] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">ラインナップ / 枠</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{selectedRule.lineup}</p>
                </article>
                <article className="rounded-2xl bg-[#10161D] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">採点方式</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{selectedRule.scoring}</p>
                </article>
                <article className="rounded-2xl bg-[#10161D] p-4 md:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">DH / UTIL の考え方</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{selectedRule.dh}</p>
                </article>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="text-sm font-semibold text-lime-300">これ何？と思ったら...</div>
              <h3 className="mt-1 text-xl font-bold">用語集で確認</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Head to Head、Rotisserie、Util、FLEX、C、SS、OPS など、ルールページで出てくる言葉をまとめて確認できます。
              </p>
              <button
                type="button"
                onClick={() => setCurrentPage("glossary")}
                className="mt-4 rounded-2xl bg-[#10161D] px-4 py-3 text-sm font-semibold text-lime-300 hover:bg-[#18212B]"
              >
                用語集を見る
              </button>
            </section>
          </section>

          <aside className="space-y-6">
            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <h3 className="text-lg font-bold">このルールが向く人</h3>
              <div className="mt-4 rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">{selectedRuleMeta.bestFor}</div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <h3 className="text-lg font-bold">FUNPICKでの見方</h3>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">{selectedRule.fit}</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
                  まずは自分が遊んでいる開催サイトを確認して、そのサイトで DH が固定枠か、Util 的な枠かを把握してからチーム編成を見るのが安全です。
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <h3 className="text-lg font-bold">見る順番</h3>
              <div className="mt-4 space-y-3">
                {[
                  "1. まず開催サイトを選ぶ",
                  "2. 採点方式がカテゴリ制かポイント制か確認する",
                  "3. DH / Util / FLEX の違いを確認する",
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>
    );
  };

  const renderFSPage = () => (
    <main className="mx-auto max-w-5xl px-4 py-8 md:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
        <div className="mb-2 text-sm font-medium text-lime-200/80">FSをはじめて知る人へ</div>
        <h2 className="text-2xl font-bold md:text-4xl">FSとは？</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          FS（ファンタジースポーツ）は、実際の選手を選んで自分のチームを作り、現実の試合での成績をもとにポイントや順位を競うスポーツ体験です。
        </p>
      </div>

      <div className="mt-8 grid gap-6">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <h3 className="text-2xl font-bold md:text-3xl">例えば</h3>
          <div className="mt-5 rounded-2xl bg-[#10161D] px-4 py-4 text-sm leading-7 text-slate-300 md:text-base">
            <div className="font-semibold">野球なら</div>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>誰を先発にするか？</li>
              <li>誰を入れ替えるか？</li>
              <li>あの選手の調子は？</li>
              <li>対戦相手との相性は？</li>
            </ul>
            <p className="mt-4">
              などを考えながら、自分だけの理想のチームを組みます。そして実際の試合結果によって、チームの評価が変わっていきます。
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <h3 className="text-xl font-bold">どう楽しむのか</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">1. 選手を選ぶ</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">好きな選手や活躍を期待する選手を集めて、自分だけのチームを作ります。</p>
            </div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">2. 編成を考える</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">試合日程、先発情報、調子、ニュースを見ながら、その日の先発や入れ替えを考えます。</p>
            </div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">3. 試合結果を追う</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">現実の試合で選んだ選手が活躍すると、自分のチームの評価や順位にも反映されます。</p>
            </div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="text-sm font-semibold text-lime-300">4. 毎日見直す</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">先発や候補選手を見直しながら、より良いチームを目指していきます。</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <h3 className="text-xl font-bold">FUNPICKで何ができるのか</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
            FUNPICKは、FSで重要になる判断を助けるためのサポートサービスです。注目ニュース、試合日程、注目選手、要注意選手をまとめて確認しながら、今日の編成を考えやすくします。
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 p-4">
              <div className="font-semibold">注目ニュースをまとめて確認</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">出場情報、先発情報、調子の変化などを見やすく整理します。</p>
            </div>
            <div className="rounded-2xl border border-slate-800 p-4">
              <div className="font-semibold">今日の試合日程をすぐ確認</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">どのカードがあるか、誰が先発かをまとめて見られます。</p>
            </div>
            <div className="rounded-2xl border border-slate-800 p-4">
              <div className="font-semibold">注目選手 / 要注意選手を把握</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">今日起用したい選手、慎重に見たい選手をすぐ把握できます。</p>
            </div>
            <div className="rounded-2xl border border-slate-800 p-4">
              <div className="font-semibold">あなたのチーム向けの判断材料を確認</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">先発候補、要注意選手、代替候補を見ながら、その日の編成を考えられます。</p>
            </div>
          </div>
        </section>

        <div className="rounded-3xl bg-lime-400/8 px-5 py-5 text-center text-lg font-semibold text-lime-200 md:text-xl">
          自分だけのオールスターチームを作ろう！
        </div>
      </div>
    </main>
  );

  const renderHomePage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
          <div className="text-sm font-semibold text-lime-300">その一手を、データで後押し！</div>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">ニュースや試合情報を見ながら、今日の最適な編成へ</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            注目ニュース、今日の試合日程、注目/要注意選手、AI編成診断をまとめて確認しながら、仮編成 → 確定での見直しまで進めやすくします。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => setCurrentPage("diagnosis")} className="rounded-2xl bg-lime-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-300">
              AI診断を見る
            </button>
            <button type="button" onClick={() => setCurrentPage("schedule")} className="rounded-2xl border border-lime-400/30 px-5 py-3 text-sm font-semibold text-lime-300 hover:bg-lime-400/10">
              試合日程を見る
            </button>
          </div>
        </section>

        <aside className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="text-sm font-semibold text-lime-300">マイチーム診断</div>
          <h3 className="mt-2 text-2xl font-bold">今日の編成チェック</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">今の編成がAI診断とどれだけ噛み合っているかをその場で確認できます。</p>
          <div className="mt-5 rounded-2xl bg-[#10161D] p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">診断スコア</div>
            <div className="mt-2 text-4xl font-bold text-lime-300">{teamDiagnosisScore}</div>
            <div className="mt-2 inline-flex rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">{teamDiagnosisLabel}</div>
            <p className="mt-4 text-sm leading-6 text-slate-300">{teamDiagnosisSummary}</p>
          </div>
          <button type="button" onClick={() => setCurrentPage("team")} className="mt-4 w-full rounded-2xl bg-lime-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-300">
            あなたのチームを見る
          </button>
        </aside>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="text-2xl font-bold">注目ニュース</h3>
            <button type="button" onClick={() => setCurrentPage("news")} className="text-sm font-semibold text-lime-300 hover:underline">もっと見る</button>
          </div>
          <div className="space-y-4">
            {news.map((item) => (
              <article key={`home-news-${item.title}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-lime-400/10 px-2 py-1 text-xs font-semibold text-lime-300">{item.tag}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
                <div className="text-lg font-bold text-slate-100">{item.title}</div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold">順位表</h3>
              <button type="button" onClick={() => setCurrentPage("standings")} className="text-sm font-semibold text-lime-300 hover:underline">もっと見る</button>
            </div>
            <div className="space-y-4">
              {Object.entries(standings).map(([leagueKey, rows]) => (
                <div key={`home-standings-${leagueKey}`} className="rounded-2xl bg-[#10161D] p-4">
                  <div className="mb-3 text-sm font-semibold text-lime-300">{leagueKey === "central" ? "セ・リーグ" : "パ・リーグ"}</div>
                  <div className="space-y-2 text-sm text-slate-300">
                    {rows.slice(0, 3).map((row, index) => (
                      <div key={`${leagueKey}-${row.team}`} className="grid grid-cols-[28px_1fr_40px_40px_40px_40px] gap-2">
                        <div className="text-slate-500">{index + 1}</div>
                        <div className="font-semibold text-slate-100">{row.team}</div>
                        <div>{row.win}</div>
                        <div>{row.lose}</div>
                        <div>{row.draw}</div>
                        <div>{row.gb}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold">成績ランキング</h3>
              <button type="button" onClick={() => setCurrentPage("rankings")} className="text-sm font-semibold text-lime-300 hover:underline">もっと見る</button>
            </div>
            <div className="space-y-3">
              {leaders.map((item) => (
                <div key={`home-leader-${item.label}`} className="flex items-center justify-between rounded-2xl bg-[#10161D] p-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{item.label}</div>
                    <button type="button" onClick={() => openPlayerDetail(item.player)} className="mt-1 text-left text-lg font-bold text-lime-300 hover:underline">{item.player}</button>
                  </div>
                  <div className="text-3xl font-bold text-lime-300">{item.value}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-2xl font-bold">今日の試合日程</h3>
          <button type="button" onClick={() => setCurrentPage("schedule")} className="text-sm font-semibold text-lime-300 hover:underline">もっと見る</button>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {games.map((game) => (
            <article key={`home-game-${game.away}-${game.home}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-500">{game.time} / {game.status}</div>
                  <div className="mt-2 text-2xl font-bold text-slate-100">{game.away} vs {game.home}</div>
                  <div className="mt-2 text-sm text-slate-400">予告先発: {game.pitchers}</div>
                  <div className="mt-2"><VenueWeatherRow venue={game.venue} weather={game.weather} compact /></div>
                </div>
                <button type="button" onClick={() => openGameDetail(game)} className="rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-[#18212B]">
                  試合詳細
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {game.environment.map((tag) => (
                  <span key={`${game.away}-${game.home}-${tag}`} className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );

  const renderSchedulePage = () => {
    const scheduleTabs = [
      { key: "today", label: "今日の試合" },
      { key: "calendar", label: "過去3日＋今後予定" },
      { key: "tips", label: "編成ヒント" },
    ];

    return (
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
          <div className="mb-2 text-sm font-medium text-lime-200/80">今日の対戦カードをひと目で確認</div>
          <h2 className="text-2xl font-bold md:text-4xl">試合日程</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            入口を3つに分けています。今日の試合を見る、日程と結果をまとめて追う、編成ヒントだけ先に確認する、のどれからでも入れます。
          </p>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-4 shadow-sm md:p-6">
          <div className="flex flex-wrap gap-3">
            {scheduleTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setScheduleView(tab.key)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${scheduleView === tab.key ? "bg-lime-400 text-slate-950" : "bg-[#10161D] text-slate-300 hover:bg-[#18212B]"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {scheduleView === "today" && (
          <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold">本日の試合一覧</h3>
                <div className="rounded-full bg-[#10161D] px-3 py-1 text-sm font-semibold text-slate-300">{games.length}試合</div>
              </div>
              <div className="space-y-4">
                {games.map((game) => (
                  <article key={`schedule-${game.away}-${game.home}`} className="rounded-2xl border border-slate-800 bg-[#10161D] p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-sm text-slate-500">{game.time} / {game.status}</div>
                        <div className="mt-2 text-2xl font-bold text-slate-100">{game.away} vs {game.home}</div>
                        <div className="mt-2 text-sm text-slate-400">予告先発: {game.pitchers}</div>
                        <div className="mt-2"><VenueWeatherRow venue={game.venue} weather={game.weather} compact /></div>
                      </div>
                      <button type="button" onClick={() => openGameDetail(game)} className="rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-[#18212B]">
                        試合詳細
                      </button>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {game.environment.map((tag) => (
                        <span key={`${game.away}-${game.home}-${tag}`} className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">{tag}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <aside className="space-y-6">
              <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
                <h3 className="text-2xl font-bold">今日の編成ヒント</h3>
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">打者有利のカードは、上位打線と長打枠を優先して見たい日です。</div>
                  <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">投手戦寄りのカードは、先発投手と出塁型の打者を軸にしやすいです。</div>
                  <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">スタメン未確定のカードは、試合開始直前の確認を優先したいです。</div>
                </div>
              </section>

              <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
                <h3 className="text-2xl font-bold">その日の試合の予想難度ランキング</h3>
                <div className="mt-4 space-y-3">
                  {[...games]
                    .sort((a, b) => b.profile.score - a.profile.score)
                    .map((game, index) => (
                      <div key={`difficulty-${game.away}-${game.home}`} className="rounded-2xl bg-[#10161D] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-semibold text-slate-100">{index + 1}. {game.away} vs {game.home}</div>
                          <div className="text-sm font-semibold text-lime-300">{game.difficulty}</div>
                        </div>
                        <div className="mt-2 text-sm text-slate-400">{game.headline}</div>
                      </div>
                    ))}
                </div>
              </section>
            </aside>
          </div>
        )}

        {scheduleView === "calendar" && (
          <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold">過去3日 + 今後予定カレンダー</h3>
              <div className="text-sm text-slate-500">終了した試合の結果と今後の予定をまとめて表示</div>
            </div>
            <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-4">
                {recentResultsDays.map((day) => (
                  <div key={`recent-${day.date}`} className="rounded-2xl bg-[#10161D] p-4">
                    <div className="mb-3 text-sm font-semibold text-lime-300">{day.date} 終了試合</div>
                    <div className="space-y-3 text-sm text-slate-300">
                      {day.games.map((game) => (
                        <div key={`${day.date}-${game.card}`} className="rounded-xl bg-[#0F141B] p-3">
                          <div className="font-semibold text-slate-100">{game.card}</div>
                          <div className="mt-1 text-slate-400">{game.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {scheduleCalendarDays.map((day) => (
                  <div key={`calendar-${day.date}`} className="rounded-2xl bg-[#10161D] p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="font-semibold text-slate-100">{day.date}</div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${day.status === "本日" ? "bg-lime-400/10 text-lime-300" : "bg-[#0F141B] text-slate-400"}`}>{day.status}</span>
                    </div>
                    <div className="space-y-3">
                      {day.items.map((item) => {
                        const [timeAndCard, venue, weather] = item.split(" / ");
                        return (
                          <div key={`${day.date}-${item}`} className="rounded-xl bg-[#0F141B] p-3">
                            <div className="font-semibold text-slate-100">{timeAndCard}</div>
                            <div className="mt-2">
                              <VenueWeatherRow venue={venue} weather={weather} compact />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {scheduleView === "tips" && (
          <div className="mt-8 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <h3 className="text-2xl font-bold">今日の編成ヒント</h3>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">打者有利のカードは、上位打線と長打枠を優先して見たい日です。</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">投手戦寄りのカードは、先発投手と出塁型の打者を軸にしやすいです。</div>
                <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">スタメン未確定のカードは、試合開始直前の確認を優先したいです。</div>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
              <h3 className="text-2xl font-bold">その日の試合の予想難度ランキング</h3>
              <div className="mt-4 space-y-3">
                {[...games]
                  .sort((a, b) => b.profile.score - a.profile.score)
                  .map((game, index) => (
                    <div key={`tips-difficulty-${game.away}-${game.home}`} className="rounded-2xl bg-[#10161D] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-semibold text-slate-100">{index + 1}. {game.away} vs {game.home}</div>
                        <div className="text-sm font-semibold text-lime-300">{game.difficulty}</div>
                      </div>
                      <div className="mt-2 text-sm text-slate-400">{game.headline}</div>
                    </div>
                  ))}
              </div>
            </section>
          </div>
        )}
      </main>
    );
  };

  const renderGameDetailPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
        <button type="button" onClick={() => setCurrentPage("schedule")} className="text-sm font-medium text-lime-300">← 試合日程に戻る</button>
        <div className="mt-3 text-sm font-semibold text-lime-300">今日のカードを深く見る</div>
        <h2 className="mt-2 text-3xl font-bold md:text-5xl">{selectedGame.away} vs {selectedGame.home}</h2>
        <div className="mt-4 text-sm text-slate-300">{selectedGame.time} / {selectedGame.status}</div>
        <div className="mt-3 text-base font-semibold text-slate-100">予告先発: {selectedGame.pitchers}</div>
        <div className="mt-3"><VenueWeatherRow venue={selectedGame.venue} weather={selectedGame.weather} /></div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-6">
          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="text-sm font-semibold text-lime-300">カードの性格</div>
            <div className="mt-4 grid gap-4 lg:grid-cols-4">
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-slate-100">得点期待度</div>
                <div className="mt-3"><StarRating value={selectedGame.profile.axes.得点期待度} /></div>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-slate-100">長打発生度</div>
                <div className="mt-3"><StarRating value={selectedGame.profile.axes.長打発生度} /></div>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-slate-100">盗塁発生度</div>
                <div className="mt-3"><StarRating value={selectedGame.profile.axes.盗塁発生度} /></div>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-slate-100">先発投手影響度</div>
                <div className="mt-3"><StarRating value={selectedGame.profile.axes.先発投手影響度} /></div>
              </div>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">確定状況</div>
                <div className="mt-2 text-base font-semibold text-slate-100">{selectedGame.certainty}</div>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">最近の起用トレンド</div>
                <div className="mt-2 text-base font-semibold text-slate-100">{selectedGame.trend}</div>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">今後の見通し</div>
                <div className="mt-2 text-base font-semibold text-slate-100">{selectedGame.outlook}</div>
                {selectedGame.outlookBasis && <p className="mt-3 text-sm leading-6 text-slate-300">{selectedGame.outlookBasis}</p>}
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-[#10161D] p-4 text-sm leading-7 text-slate-300">{selectedGame.memo}</div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="text-sm font-semibold text-lime-300">予告先発</div>
            <h3 className="mt-1 text-xl font-bold">最近の内容は直近3試合まで表示</h3>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {[
                { side: selectedGame.away, data: selectedGame.starters.away },
                { side: selectedGame.home, data: selectedGame.starters.home },
              ].map((item) => (
                <article key={`starter-${item.side}`} className="rounded-2xl bg-[#10161D] p-5">
                  <div className="text-sm font-semibold text-lime-300">{item.side} 先発</div>
                  <div className="mt-2 text-2xl font-bold text-slate-100">{item.data.name}</div>
                  <div className="mt-1 text-sm text-slate-500">{item.data.team} / {item.data.hand}</div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">防御率 <span className="font-semibold text-slate-100">{item.data.season.era}</span></div>
                    <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">投球回 <span className="font-semibold text-slate-100">{item.data.season.innings}</span></div>
                    <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">奪三振 <span className="font-semibold text-slate-100">{item.data.season.so}</span></div>
                    <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">WHIP <span className="font-semibold text-slate-100">{item.data.season.whip}</span></div>
                  </div>
                  <div className="mt-4 text-sm font-semibold text-slate-100">直近3試合</div>
                  <div className="mt-2 space-y-2 text-sm text-slate-300">
                    {item.data.recentGames.slice(0, 3).map((gameLine) => (
                      <div key={`${item.data.name}-${gameLine}`} className="rounded-xl bg-[#0F141B] p-3">{gameLine}</div>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-slate-400">{item.data.vsOpponent}</div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="text-sm font-semibold text-lime-300">見るポイント</div>
            <h3 className="mt-1 text-xl font-bold">編成で意識したいこと</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {selectedGame.watchpoints.map((point) => (
                <article key={`${selectedGame.away}-${selectedGame.home}-${point.title}`} className="rounded-2xl bg-[#10161D] p-4">
                  <div className="text-sm font-semibold text-lime-300">{point.title}</div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{point.text}</p>
                </article>
              ))}
            </div>
            {selectedGame.keyChecks && (
              <div className="mt-4 rounded-2xl bg-[#10161D] p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">このカードの確認ポイント</div>
                <div className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                  {selectedGame.keyChecks.map((item) => (
                    <div key={`${selectedGame.away}-${selectedGame.home}-${item}`} className="rounded-xl bg-[#0F141B] p-3">{item}</div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-xl font-bold">対戦データ</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl bg-[#10161D] p-4">今季対戦: <span className="font-semibold text-slate-100">{selectedGame.headToHead.season}</span></div>
              <div className="rounded-2xl bg-[#10161D] p-4">直近5試合: <span className="font-semibold text-slate-100">{selectedGame.headToHead.last5}</span></div>
              <div className="rounded-2xl bg-[#10161D] p-4">球場別: <span className="font-semibold text-slate-100">{selectedGame.headToHead.stadium}</span></div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-xl font-bold">最近の対戦</h3>
            <div className="mt-4 space-y-3">
              {selectedGame.recentMeetings.map((meeting) => (
                <div key={`${selectedGame.away}-${selectedGame.home}-${meeting.date}`} className="rounded-2xl bg-[#10161D] p-4 text-sm text-slate-300">
                  <div className="font-semibold text-slate-100">{meeting.date} / {meeting.score}</div>
                  <div className="mt-2 text-slate-400">{meeting.note}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-xl font-bold">関連ニュース</h3>
            <div className="mt-4 space-y-3">
              {selectedGame.relatedNews.map((item) => (
                <div key={`${selectedGame.away}-${selectedGame.home}-news-${item}`} className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">{item}</div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-xl font-bold">このカードでチーム内にいる選手</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              {selectedGameRosterHits.length > 0 ? selectedGameRosterHits.map((player) => (
                <div key={`${selectedGame.away}-${selectedGame.home}-${player.name}`} className="rounded-2xl bg-[#10161D] p-4">
                  <button type="button" onClick={() => openPlayerDetail(player.name)} className="font-semibold text-lime-300 hover:underline">{player.name}</button>
                  <div className="mt-1 text-slate-500">{player.team} / {player.positions.join(", ")}</div>
                </div>
              )) : <div className="rounded-2xl bg-[#10161D] p-4 text-slate-400">このカードの選手はまだあなたのチームに入っていません。</div>}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );

  const renderDiagnosisPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
        <div className="mb-2 text-sm font-medium text-lime-200/80">仮編成 → 確定で詰めるための判断ガイド</div>
        <h2 className="text-2xl font-bold md:text-4xl">{aiDiagnosisData.title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">{aiDiagnosisData.summary}</p>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-lime-300">診断の精度</div>
            <h3 className="mt-1 text-xl font-bold">どれくらい信頼して見ていいか</h3>
          </div>
          <div className="rounded-2xl bg-[#10161D] px-4 py-3 text-right">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">診断精度</div>
            <div className="mt-1 text-3xl font-bold text-lime-300">{aiDiagnosisData.confidence.score}</div>
            <div className="text-xs text-slate-500">/ 100 ・ {aiDiagnosisData.confidence.label}</div>
          </div>
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-2xl bg-[#10161D] p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">現在の前提</div>
            <div className="mt-2 text-base font-semibold text-slate-100">{aiDiagnosisData.confidence.status}</div>
            <p className="mt-3 text-sm leading-7 text-slate-300">{aiDiagnosisData.confidence.note}</p>
          </article>
          <div className="grid gap-4 sm:grid-cols-2">
            {aiDiagnosisData.confidence.factors.map((item) => (
              <article key={`diag-factor-${item.label}`} className="rounded-2xl bg-[#10161D] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-slate-100">{item.label}</div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.value === "高" ? "bg-lime-400/10 text-lime-300" : "bg-yellow-300/10 text-yellow-200"}`}>{item.value}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="text-sm font-semibold text-lime-300">どうやって判定しているか</div>
        <h3 className="mt-1 text-xl font-bold">診断の重み</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {aiDiagnosisData.scoring.map((item) => (
            <article key={`diag-scoring-${item.label}`} className="rounded-2xl bg-[#10161D] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-slate-100">{item.label}</div>
                <div className="text-lg font-bold text-lime-300">{item.weight}</div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {[
          { title: "スタメン推奨（野手）", rows: aiDiagnosisData.recommendedBatters },
          { title: "スタメン推奨（先発投手）", rows: aiDiagnosisData.recommendedPitchers },
          { title: "ベンチ推奨", rows: aiDiagnosisData.bench },
          { title: "見送り候補", rows: aiDiagnosisData.sit },
        ].map((section) => (
          <section key={`diag-section-${section.title}`} className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-xl font-bold">{section.title}</h3>
            <div className="mt-4 space-y-4">
              {section.rows.map((item) => (
                <article key={`${section.title}-${item.player}`} className="rounded-2xl bg-[#10161D] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <button type="button" onClick={() => openPlayerDetail(item.player)} className="text-left text-lg font-bold text-lime-300 hover:underline">{item.player}</button>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.reasons.map((reason) => (
                          <span key={`${item.player}-${reason}`} className="rounded-full bg-[#0F141B] px-3 py-1 text-xs font-semibold text-slate-300">{reason}</span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">評価</div>
                      <div className="mt-1 text-3xl font-bold text-lime-300">{item.score}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );

  const renderStandingsPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
        <div className="mb-2 text-sm font-medium text-lime-200/80">セ・パ両方の詳しい順位を確認</div>
        <h2 className="text-2xl font-bold md:text-4xl">順位表</h2>
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {Object.entries(standings).map(([leagueKey, rows]) => (
          <section key={`standings-${leagueKey}`} className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-2xl font-bold">{leagueKey === "central" ? "セントラル・リーグ" : "パシフィック・リーグ"}</h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800">
              <div className="grid grid-cols-[60px_1fr_60px_60px_60px_60px] bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-400">
                <div>順</div><div>チーム名</div><div>勝</div><div>負</div><div>引</div><div>差</div>
              </div>
              {rows.map((row, index) => (
                <div key={`${leagueKey}-${row.team}`} className="grid grid-cols-[60px_1fr_60px_60px_60px_60px] border-t border-slate-800/70 px-4 py-3 text-sm text-slate-300">
                  <div className="font-semibold text-slate-500">{index + 1}</div>
                  <div className="font-semibold text-slate-100">{row.team}</div>
                  <div>{row.win}</div>
                  <div>{row.lose}</div>
                  <div>{row.draw}</div>
                  <div>{row.gb}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );

  const renderTeamPage = () => (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-lime-300">チーム編成</div>
            <h2 className="mt-1 text-2xl font-bold md:text-4xl">ポジションを押して選手を入れ替える</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-[#10161D] px-3 py-1 font-semibold text-lime-300">現在の基準ルール: {rulesPageData[selectedRuleType].label}</span>
              <span className={`rounded-full px-3 py-1 font-semibold ${hasUnsavedChanges ? "bg-yellow-300/10 text-yellow-200" : "bg-lime-400/10 text-lime-300"}`}>{hasUnsavedChanges ? "未保存の変更あり" : `保存状態: ${savedTeamState.savedAtLabel}`}</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">編成表示</span>
              <div className="inline-flex rounded-2xl bg-[#10161D] p-1">
                <button
                  type="button"
                  onClick={() => setTeamDisplayMode("standard")}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${teamDisplayMode === "standard" ? "bg-lime-400 text-slate-950" : "text-slate-300 hover:text-slate-100"}`}
                >
                  FUNPICK標準
                </button>
                <button
                  type="button"
                  onClick={() => setTeamDisplayMode("rule")}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${teamDisplayMode === "rule" ? "bg-lime-400 text-slate-950" : "text-slate-300 hover:text-slate-100"}`}
                >
                  ルールに合わせる
                </button>
              </div>
              <span className="text-xs text-slate-500">
                {teamDisplayMode === "standard" ? "FUNPICK標準の守備配置ベースで表示中" : `${rulesPageData[selectedRuleType].label} の枠に合わせて表示中`}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={openTeamCreationFlow} className="rounded-2xl bg-[#10161D] px-4 py-3 text-sm font-semibold text-slate-100 hover:bg-[#18212B]">
              型とプリセットを変更
            </button>
            <button type="button" onClick={handleSaveTeam} className={`rounded-2xl px-4 py-3 text-sm font-semibold ${hasUnsavedChanges ? "bg-lime-400 text-slate-950 hover:bg-lime-300" : "bg-[#10161D] text-slate-500"}`}>
              保存する
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
          {teamDisplayMode === "standard" ? (
            <>
              <div className="relative mx-auto aspect-[0.9/1] w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800 bg-[#D9DEE5]">
                <img src={TEAM_FIELD_BG} alt="field" className="absolute inset-0 h-full w-full object-cover" />
                {fieldSlots.map((slot) => {
                  const player = teamLineup[slot.key];
                  return (
                    <button
                      key={slot.key}
                      type="button"
                      onClick={() => openPlayerModal({ area: "field", ...slot })}
                      className={`absolute ${slot.position} flex h-20 w-24 flex-col items-center justify-center rounded-2xl border px-2 text-center shadow-lg ${player ? "border-sky-300 bg-white/95 text-slate-900" : "border-slate-300 bg-white/80 text-slate-700"}`}
                    >
                      <div className="text-[11px] font-semibold text-slate-500">{slot.label}</div>
                      <div className="mt-1 text-sm font-bold">{player?.name ?? "追加"}</div>
                      <div className="mt-1 text-[11px] text-slate-500">{player?.team ?? slot.allowed.join("/")}</div>
                    </button>
                  );
                })}
                {benchSlots.map((slot, index) => (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => openPlayerModal({ area: "bench", index, ...slot })}
                    className={`absolute ${BENCH_SEAT_POSITIONS[index]} flex h-20 w-24 flex-col items-center justify-center rounded-2xl border px-2 text-center shadow-lg ${slot.player ? "border-sky-300 bg-white/95 text-slate-900" : "border-slate-300 bg-white/80 text-slate-700"}`}
                  >
                    <div className="text-[11px] font-semibold text-slate-500">{slot.label}</div>
                    <div className="mt-1 text-sm font-bold">{slot.player?.name ?? "追加"}</div>
                    <div className="mt-1 text-[11px] text-slate-500">{slot.player?.team ?? slot.allowed.join("/")}</div>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-center text-sm leading-6 text-slate-300">
                各ポジションやベンチ枠を押すと、その枠に入れられる選手一覧を開けます。検索やフィルターで候補を絞れます。
              </p>
              <div className="mt-4 rounded-2xl bg-[#0F141B] px-4 py-3">
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">ポジション表記</div>
                <div className="flex flex-wrap gap-2">
                  {positionLegend.map((item) => (
                    <div key={item.short} className="rounded-full bg-[#10161D] px-3 py-1 text-[11px] text-slate-300">
                      <span className="font-semibold text-lime-300">{item.short}</span>
                      <span className="mx-1 text-slate-500">=</span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {renderRuleAlignedRosterBoard()}
              <div className="mt-4 rounded-2xl bg-[#0F141B] px-4 py-3 text-sm leading-6 text-slate-300">
                ルール準拠表示では、選んだ開催ルールに近い枠構成で確認できます。守備位置そのものより、実際の編成枠の数と種類を優先して見たい時に使う表示です。
              </div>
            </>
          )}
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">現在の型</h3>
            <div className="mt-4 space-y-3 rounded-2xl bg-[#10161D] p-4">
              <div>
                <div className="text-sm font-semibold text-lime-300">{activeRosterType.label}</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{activeRosterType.description}</p>
              </div>
              <div className="rounded-2xl bg-[#0F141B] p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">現在のルール</div>
                <div className="mt-2 text-sm font-semibold text-slate-100">{rulesPageData[selectedRuleType].label}</div>
                <div className="mt-1 text-sm text-lime-300">{rulesPageData[selectedRuleType].format}</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{currentRuleRosterConfig.description}</p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">今日の編成Tips</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
              {activeTemplate.tips.map((tip) => (
                <li key={`team-tip-${tip}`}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">今日の情報</h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">ソフトバンク vs 日本ハムは長打期待が高く、中軸打者を厚めに見たいカードです。球場はみずほPayPayドーム、天候は屋内です。</div>
              <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">広島 vs 中日は投手戦寄り。球場はマツダスタジアム、天候は曇り/雨想定で、野手を広く取りすぎない方が安全です。</div>
              <div className="rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">スタメン未確定の選手がいる場合は、試合開始直前の確認を優先したいです。</div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <div className="mb-3 text-sm font-semibold text-lime-300">AI編成診断</div>
            <div className="rounded-2xl bg-[#10161D] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-bold text-slate-100">今の編成との噛み合い</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{teamDiagnosisSummary}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">診断スコア</div>
                  <div className="mt-1 text-3xl font-bold text-lime-300">{teamDiagnosisScore}</div>
                  <div className="text-xs text-slate-500">/ 100</div>
                </div>
              </div>
              <div className="mt-4 inline-flex rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">{teamDiagnosisLabel}</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">入っている推奨野手</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.starterBatters.length > 0 ? teamDiagnosisInsights.starterBatters.map((item) => item.player).join(" / ") : "まだ反映なし"}</div>
                </div>
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">入っている先発投手推奨</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.starterPitchers.length > 0 ? teamDiagnosisInsights.starterPitchers.map((item) => item.player).join(" / ") : "まだ反映なし"}</div>
                </div>
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300 sm:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">見送り候補として入っている選手</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.sit.length > 0 ? teamDiagnosisInsights.sit.map((item) => item.player).join(" / ") : "なし"}</div>
                </div>
                <div className="rounded-xl bg-[#0F141B] p-3 text-sm text-slate-300 sm:col-span-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">まだ入っていない主力候補</div>
                  <div className="mt-2 font-semibold text-slate-100">{teamDiagnosisInsights.missingCore.length > 0 ? teamDiagnosisInsights.missingCore.map((item) => item.player).join(" / ") : "主力候補は概ね入っています"}</div>
                </div>
              </div>
              <button type="button" onClick={() => setCurrentPage("diagnosis")} className="mt-4 w-full rounded-2xl bg-lime-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-300">
                詳しい診断を見る
              </button>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-[#131A22] p-6 shadow-sm">
            <h3 className="text-lg font-bold">初心者向け チームの組み方</h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-lime-300">1. まずは先発投手から見る</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">その日のカード全体の流れが見えやすくなります。</p>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-lime-300">2. 上位打線を優先する</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">打席数と得点機会が増えやすく、判断が安定します。</p>
              </div>
              <div className="rounded-2xl bg-[#10161D] p-4">
                <div className="text-sm font-semibold text-lime-300">3. 要注意選手は直前まで確認</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">不調や相性不安がある選手は、無理に固定しない方が安全です。</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );

  const renderSubscriptionPage = () => (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#0F141B] to-[#151C24] ring-1 ring-lime-400/20 p-6 text-white shadow-lg md:p-8">
        <div className="mb-2 text-sm font-medium text-lime-200/80">今のプラン確認と変更</div>
        <h2 className="text-2xl font-bold md:text-4xl">プラン確認</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          現在のプランを確認しながら、必要なら保存枠の多いプランへ変更できます。複数ルールごとに別チームを持ちたい場合は、上位プランを想定しています。
        </p>
        <div className="mt-4 inline-flex rounded-full bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-300">
          現在のプラン: {currentPlan}
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {[
          { title: "Free", price: "¥0", points: ["保存枠 1", "基本のAI診断", "手動で上書き保存"] },
          { title: "Plus", price: "¥980/月", points: ["保存枠 3", "ルール別に別チーム保存", "保存時比較サポート"] },
          { title: "Pro", price: "¥1,980/月", points: ["保存枠 10", "複数ルール運用", "将来の大会連携向け"] },
        ].map((plan) => (
          <section key={plan.title} className={`rounded-3xl border p-6 shadow-sm ${currentPlan === plan.title ? "border-lime-400 bg-lime-400/5" : "border-slate-800 bg-[#131A22]"}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-semibold text-lime-300">{plan.title}</div>
              {currentPlan === plan.title && <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">現在</span>}
            </div>
            <div className="mt-2 text-3xl font-bold">{plan.price}</div>
            <div className="mt-4 space-y-3">
              {plan.points.map((point) => (
                <div key={`${plan.title}-${point}`} className="rounded-2xl bg-[#10161D] p-4 text-sm text-slate-300">{point}</div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCurrentPlan(plan.title)}
              className={`mt-5 w-full rounded-2xl px-4 py-3 text-sm font-semibold ${currentPlan === plan.title ? "bg-[#10161D] text-slate-400" : "bg-lime-400 text-slate-950 hover:bg-lime-300"}`}
            >
              {currentPlan === plan.title ? "現在のプラン" : "このプランに変更"}
            </button>
          </section>
        ))}
      </div>
    </main>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "rules":
        return renderRulesPage();
      case "glossary":
        return renderGlossaryPage();
      case "fs":
        return renderFSPage();
      case "schedule":
        return renderSchedulePage();
      case "team":
        return renderTeamPage();
      case "players":
        return renderPlayersIndexPage();
      case "teamRoster":
        return renderTeamRosterPage();
      case "playerDetail":
        return renderPlayerDetailPage();
      case "gameDetail":
        return renderGameDetailPage();
      case "diagnosis":
        return renderDiagnosisPage();
      case "news":
        return renderNewsPage();
      case "standings":
        return renderStandingsPage();
      case "rankings":
        return renderRankingsPage();
      case "subscription":
        return renderSubscriptionPage();
      case "home":
      default:
        return renderHomePage();
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-[#0B0F14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-lime-300">
              Fantasy Support AI
            </div>
            <h1 className="text-xl font-bold md:text-2xl">FUNPICK</h1>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <nav className="flex items-center gap-2 text-sm font-medium">
              {topNavigation.map((item) => (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setHoveredNavKey(item.key)}
                  onMouseLeave={() => setHoveredNavKey(null)}
                >
                  <button
                    className={`rounded-2xl px-4 py-2 transition ${isNavActive(item.key) ? "bg-lime-400/10 text-lime-300" : "text-slate-400 hover:bg-[#131A22] hover:text-slate-100"}`}
                    onClick={() => {
                      if (item.children.length > 0) {
                        setHoveredNavKey(item.key);
                      }
                      setCurrentPage(item.page);
                    }}
                    type="button"
                  >
                    {item.label}
                  </button>
                  {item.children.length > 0 && hoveredNavKey === item.key && (
                    <div className="absolute left-0 top-full z-30 w-64 pt-2">
                      <div className="rounded-2xl border border-slate-800 bg-[#131A22] p-2 shadow-2xl">
                        {item.children.map((child) => (
                          <button
                            key={`${item.key}-${child.label}`}
                            type="button"
                            onClick={() => {
                              openTopNavTarget(child.page, child.view);
                              setHoveredNavKey(null);
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm text-slate-300 transition hover:bg-[#10161D] hover:text-lime-300"
                          >
                            <span>{child.label}</span>
                            <span className="text-slate-600">›</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setCurrentPage("subscription")}
              className="rounded-full border border-lime-400/25 bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-300 hover:bg-lime-400/15"
            >
              現在のプラン: {currentPlan}
            </button>
          </div>
        </div>
        <div className="border-t border-slate-800 px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => setCurrentPage("subscription")}
            className="mb-3 w-full rounded-full border border-lime-400/25 bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-300"
          >
            現在のプラン: {currentPlan}
          </button>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {topNavigation.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setMobileNavKey((prev) => (prev === item.key ? null : item.key))}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold ${isNavActive(item.key) ? "bg-lime-400 text-slate-950" : "bg-[#131A22] text-slate-300"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          {mobileNavKey && topNavigation.find((item) => item.key === mobileNavKey)?.children?.length > 0 && (
            <div className="mt-3 rounded-2xl border border-slate-800 bg-[#131A22] p-2">
              {topNavigation.find((item) => item.key === mobileNavKey).children.map((child) => (
                <button
                  key={`${mobileNavKey}-${child.label}`}
                  type="button"
                  onClick={() => {
                    openTopNavTarget(child.page, child.view);
                    setMobileNavKey(null);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm text-slate-300 transition hover:bg-[#10161D] hover:text-lime-300"
                >
                  <span>{child.label}</span>
                  <span className="text-slate-600">›</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="border-b border-slate-800 bg-[#0B0F14]/80">
        <div className="mx-auto max-w-7xl px-4 py-3 md:px-6">
          <Breadcrumbs items={breadcrumbItems} onNavigate={setCurrentPage} />
        </div>
      </div>

      {renderCurrentPage()}

      {isRuleSelectModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 px-4 py-6">
          <div className="w-full max-w-5xl rounded-3xl bg-[#131A22] p-6 shadow-2xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-lime-300">チーム作成の前に</div>
                <h3 className="mt-1 text-2xl font-bold">ルールを選ぶ</h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  参加したいファンタジースポーツのルールに近いものを選ぶと、編成枠や見方を合わせやすくなります。あとで変更可能です。
                </p>
              </div>
              <button
                className="rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-[#18212B]"
                onClick={handleRuleSelectionLater}
                type="button"
              >
                あとで選ぶ
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Object.entries(ruleSelectionCards).map(([key, description]) => (
                <article
                  key={`rule-select-${key}`}
                  onClick={() => handleRuleCardSelect(key)}
                  className={`cursor-pointer rounded-3xl border p-5 text-left transition ${pendingRuleType === key ? "border-lime-400 bg-lime-400/8" : "border-slate-800 bg-[#131A22] hover:border-lime-400/50"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-lg font-bold text-slate-100">{key}</div>
                      <div className="mt-1 text-sm font-semibold text-lime-300">{rulesPageData[key].format}</div>
                    </div>
                    {pendingRuleType === key && (
                      <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">選択中</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleRuleSelection(key);
                    }}
                    className="mt-4 inline-flex rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-lime-300 hover:bg-[#18212B]"
                  >
                    このルールを選ぶ
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {isPresetModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 px-4 py-6">
          <div className="w-full max-w-5xl rounded-3xl bg-[#131A22] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-lime-300">チーム設定</div>
                <h3 className="mt-1 text-2xl font-bold">型とプリセットを選ぶ</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">C は捕手、SP は先発投手、OF は外野手、INF は内野手枠、UTIL は野手の汎用枠です。</p>
                <div className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-[#0F141B] px-4 py-3 text-sm text-slate-300">
                  <span className="font-semibold text-lime-300">現在選択中のルール</span>
                  <span>{rulesPageData[selectedRuleType].label}</span>
                  <span className="text-slate-600">/</span>
                  <span>{rulesPageData[selectedRuleType].format}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  className="rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-[#18212B]"
                  onClick={handleBackToRuleSelection}
                  type="button"
                >
                  ルール選択に戻る
                </button>
                <button
                  className="rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-[#18212B]"
                  onClick={() => setIsPresetModalOpen(false)}
                  type="button"
                >
                  閉じる
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {Object.entries(rosterTypeConfigs).map(([key, type]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleRosterTypeChange(key)}
                  className={`rounded-3xl border p-5 text-left transition ${rosterType === key ? "border-lime-400 bg-lime-400/8" : "border-slate-800 bg-[#131A22] hover:border-lime-400/50"}`}
                >
                  <div className="text-lg font-bold text-slate-100">{type.label}</div>
                  <div className="mt-1 text-sm font-semibold text-lime-300">{type.title}</div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{type.description}</p>
                  <div className="mt-3 text-xs leading-5 text-slate-500">{type.closestStyle}</div>
                  <div className="mt-4 rounded-2xl bg-[#0F141B] px-4 py-3 text-sm leading-6 text-slate-300">
                    {type.supplement}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8">
              <div className="text-sm font-semibold text-lime-300">プリセット</div>
              <h4 className="mt-1 text-xl font-bold">ベースにするチームを選ぶ</h4>
              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {Object.entries(presetTemplates).map(([name, preset]) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => applyPreset(name, rosterType)}
                    className={`rounded-3xl border p-5 text-left transition ${selectedPreset === name ? "border-lime-400 bg-lime-400/8" : "border-slate-800 bg-[#131A22] hover:border-lime-400/50"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-lg font-bold text-slate-100">{name}</div>
                      <span className="rounded-full bg-[#0F141B] px-3 py-1 text-xs font-semibold text-slate-400">テンプレ</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{preset.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {isOverwriteConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 px-4 py-6">
          <div className="w-full max-w-xl rounded-3xl bg-[#131A22] p-6 shadow-2xl">
            <div className="text-sm font-semibold text-yellow-200">保存の確認</div>
            <h3 className="mt-1 text-2xl font-bold">現在のチームを上書きしますか？</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              今の作成中チームを保存すると、現在のチームはこの内容で上書きされます。既存チームは保存後の内容に置き換わります。
            </p>
            <div className="mt-5 rounded-2xl bg-[#10161D] p-4 text-sm leading-6 text-slate-300">
              ルール: {rulesPageData[selectedRuleType].label}<br />
              型: {activeRosterType.label}<br />
              プリセット: {selectedPreset}
            </div>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
              <button type="button" onClick={openSubscriptionPage} className="rounded-2xl border border-lime-400/30 px-4 py-3 text-sm font-semibold text-lime-300 hover:bg-lime-400/10">
                プランを変更
              </button>
              <div className="flex flex-wrap justify-end gap-3">
                <button type="button" onClick={confirmOverwriteTeam} className="rounded-2xl bg-lime-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-300">
                  はい
                </button>
                <button type="button" onClick={cancelOverwriteTeam} className="rounded-2xl bg-[#0F141B] px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-[#18212B]">
                  いいえ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isPlayerModalOpen && editingSlot && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 px-4 py-6">
          <div className="w-full max-w-5xl rounded-3xl bg-[#131A22] p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-lime-300">{editingSlot.label}</div>
                <h3 className="mt-1 text-2xl font-bold">候補選手を選ぶ</h3>
              </div>
              <button
                className="rounded-2xl bg-[#0F141B] px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-[#18212B]"
                onClick={() => setIsPlayerModalOpen(false)}
                type="button"
              >
                閉じる
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <input
                value={playerSearch}
                onChange={(event) => setPlayerSearch(event.target.value)}
                placeholder="選手名で検索"
                className="w-full rounded-2xl border border-slate-800 px-4 py-3 text-sm outline-none focus:border-lime-400"
              />
              <div className="grid gap-3 md:grid-cols-2">
                <select
                  value={teamFilter}
                  onChange={(event) => setTeamFilter(event.target.value)}
                  className="rounded-2xl border border-slate-800 px-4 py-3 text-sm outline-none focus:border-lime-400"
                >
                  {teamFilterOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <select
                  value={sortMode}
                  onChange={(event) => setSortMode(event.target.value)}
                  className="rounded-2xl border border-slate-800 px-4 py-3 text-sm outline-none focus:border-lime-400"
                >
                  <option value="名前の昇順">名前の昇順</option>
                  <option value="名前の降順">名前の降順</option>
                  <option value="背番号順">背番号順</option>
                </select>
              </div>
            </div>

            <div className="mt-5 max-h-[55vh] overflow-y-auto pr-1">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {filteredPlayers.map((player) => (
                  <article key={`${editingSlot.label}-${player.name}`} className="rounded-2xl border border-slate-800 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-base font-semibold text-slate-100">{player.name}</div>
                        <div className="mt-1 text-sm text-slate-500">{player.team} / {player.positions.join(", ")} / #{player.number}</div>
                      </div>
                      <span className="rounded-full bg-[#0F141B] px-3 py-1 text-xs font-semibold text-slate-400">{player.type}</span>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button
                        className="rounded-2xl bg-lime-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow hover:bg-lime-300"
                        onClick={() => addPlayerToTeam(player)}
                        type="button"
                      >
                        チームに加える
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
