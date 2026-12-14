(() => {
  const I18N = {
    en: {
      language: "Language",
      backHome: "← Home",
      howto: "How to play",
      share: "Share",
      privacy: "Privacy Policy",
      contact: "Contact",
      otherWorks: "Other works",
      howtoTitle: "How to play",
      howtoLead: "Turn car-window motion into a little runner on your screen.",
      howto1Title: "1. Start moving",
      howto1Body: "With GPS available, the runner speeds up as you move. You can also use the test background or a manual slider in settings.",
      howto2Title: "2. Optional camera boost",
      howto2Body: "Tap the camera button to add a small motion boost from sideways scenery flow. GPS stays the main speed source.",
      howto3Title: "3. Jump, clones, and faces",
      howto3Body: "Use JUMP for a hop. Add clones with +, drag them, pinch to resize, and tap a figure to customize size or face. Tap empty space to edit everyone at once.",
      howto4Title: "4. Fullscreen",
      howto4Body: "Use the corner fullscreen control for a landscape view. Controls stay on-screen; the face button remains available.",
      welcomeTitle: "Quick tips",
      welcome1: "Move to make the runner run (GPS). Camera is an optional boost.",
      welcome2: "Jump, add clones, pinch to resize, and tap faces to customize.",
      welcome3: "Tap empty space to change everyone’s size or face together.",
      welcomeOk: "Got it",
      shareText: "Look at that runner racing past the window!",
      shareCopied: "Link copied",
    },
    es: {
      language: "Idioma",
      backHome: "← Inicio",
      howto: "Cómo jugar",
      share: "Compartir",
      privacy: "Política de privacidad",
      contact: "Contacto",
      otherWorks: "Otros trabajos",
      howtoTitle: "Cómo jugar",
      howtoLead: "Convierte el movimiento de la ventanilla en un corredor en tu pantalla.",
      howto1Title: "1. Empieza a moverte",
      howto1Body: "Con GPS, el corredor acelera según te muevas. También puedes usar el fondo de prueba o el control manual.",
      howto2Title: "2. Cámara opcional",
      howto2Body: "Activa la cámara para un pequeño impulso por el flujo del paisaje. El GPS sigue siendo la velocidad principal.",
      howto3Title: "3. Salto, clones y caras",
      howto3Body: "Usa JUMP para saltar. Añade clones con +, arrástralos, pellizca para cambiar el tamaño y toca una figura para personalizar. Toca el vacío para editar a todos.",
      howto4Title: "4. Pantalla completa",
      howto4Body: "Usa el control de pantalla completa. Los botones se quedan en pantalla; el de la cara sigue disponible.",
      welcomeTitle: "Consejos rápidos",
      welcome1: "Muévete para que corra (GPS). La cámara es un impulso opcional.",
      welcome2: "Salta, añade clones, pellizca el tamaño y toca caras para personalizar.",
      welcome3: "Toca el espacio vacío para cambiar tamaño o cara de todos.",
      welcomeOk: "Entendido",
      shareText: "¡Mira a ese corredor pasando por la ventana!",
      shareCopied: "Enlace copiado",
    },
    zh: {
      language: "语言",
      backHome: "← 首页",
      howto: "玩法",
      share: "分享",
      privacy: "隐私政策",
      contact: "联系",
      otherWorks: "其他作品",
      howtoTitle: "玩法说明",
      howtoLead: "把车窗外的移动变成屏幕上的奔跑小人。",
      howto1Title: "1. 开始移动",
      howto1Body: "有 GPS 时，速度会跟随你的移动。也可以用测试背景或手动滑条。",
      howto2Title: "2. 可选摄像头加速",
      howto2Body: "点摄像头可根据横向景物流动做小幅加速。主速度仍以 GPS 为准。",
      howto3Title: "3. 跳跃、分身与脸",
      howto3Body: "用 JUMP 跳跃。用 + 添加分身，拖动、捏合缩放，点选人物改大小或脸。点空白可一起改。",
      howto4Title: "4. 全屏",
      howto4Body: "用角落的全屏按钮横屏游玩。控件留在画面内，换脸按钮也可用。",
      welcomeTitle: "快速提示",
      welcome1: "移动让小人跑起来（GPS）。摄像头只是可选加速。",
      welcome2: "跳跃、加分身、捏合缩放，点脸自定义。",
      welcome3: "点空白处可同时改大家的大小或脸。",
      welcomeOk: "知道了",
      shareText: "快看窗外那个奔跑的小人！",
      shareCopied: "链接已复制",
    },
    ja: {
      language: "言語",
      backHome: "← ホーム",
      howto: "遊び方",
      share: "シェア",
      privacy: "プライバシーポリシー",
      contact: "お問い合わせ",
      otherWorks: "その他の作品",
      howtoTitle: "遊び方",
      howtoLead: "車窓の動きを、画面のランナーに変えます。",
      howto1Title: "1. 動き出す",
      howto1Body: "GPSがあるときは移動に合わせて走ります。テスト背景や手動スライダーも使えます。",
      howto2Title: "2. カメラ（任意）",
      howto2Body: "カメラをオンにすると横流れで少し躍動します。速度の主役はGPSです。",
      howto3Title: "3. ジャンプ・分身・顔",
      howto3Body: "JUMPで跳びます。＋で分身、ドラッグやピンチで位置・サイズ、タップで顔や大きさを変更。空白タップで全員まとめて変更。",
      howto4Title: "4. 全画面",
      howto4Body: "隅の全画面で横向き表示。操作は画面内に残り、顔ボタンも使えます。",
      welcomeTitle: "かんたんガイド",
      welcome1: "動くと走ります（GPS）。カメラは任意のブーストです。",
      welcome2: "ジャンプ、分身追加、ピンチでサイズ、顔でカスタム。",
      welcome3: "空白をタップすると全員のサイズや顔をまとめて変更。",
      welcomeOk: "わかった",
      shareText: "車窓のランナー、見てみて！",
      shareCopied: "リンクをコピーしました",
    },
  };

  function detectLang() {
    const raw = (navigator.language || "en").toLowerCase();
    if (raw.startsWith("ja")) return "ja";
    if (raw.startsWith("es")) return "es";
    if (raw.startsWith("zh")) return "zh";
    return "en";
  }

  function resolveLang(stored) {
    if (!stored || stored === "auto") return detectLang();
    return I18N[stored] ? stored : "en";
  }

  function applyI18n(lang) {
    const pack = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (pack[key] != null) el.setAttribute("aria-label", pack[key]);
    });
    window.__wrI18n = pack;
    window.__wrLang = lang;
  }

  function initLangSelect(selectEl) {
    if (!selectEl) return;
    const stored = localStorage.getItem("wr-lang") || "auto";
    selectEl.value = stored;
    applyI18n(resolveLang(stored));
    selectEl.addEventListener("change", () => {
      localStorage.setItem("wr-lang", selectEl.value);
      applyI18n(resolveLang(selectEl.value));
    });
  }

  window.WR_I18N = { I18N, detectLang, resolveLang, applyI18n, initLangSelect };
  const bootSelect = document.getElementById("langSelect");
  if (bootSelect) initLangSelect(bootSelect);
  else applyI18n(resolveLang(localStorage.getItem("wr-lang") || "auto"));
})();
