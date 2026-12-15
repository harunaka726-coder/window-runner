(() => {
  const I18N = {
    en: {
      language: "Language",
      backHome: "Back",
      howto: "How to play",
      share: "Share",
      privacy: "Privacy Policy",
      contact: "Contact",
      otherWorks: "Other works",
      howtoTitle: "How to play",
      howtoLead: "",
      howto1Title: "1. Turn on camera and GPS",
      howto1Body: "Please turn on both the camera and GPS.",
      howto2Title: "2. Start moving",
      howto2Body: "From the on-screen image and GPS, the runner walks, runs, or rests.",
      howto3Title: "3. Jump, clones, and face change",
      howto3Body: "Use the ↑ button to hop. Add clones with +, drag them, pinch to resize, and tap a figure to customize size or face. Tap empty space to edit everyone at once.",
      howto4Title: "4. Fullscreen",
      howto4Body: "The fullscreen button switches to landscape view.",
      welcomeTitle: "Quick tips",
      welcome1: "Please turn on both the camera and GPS.",
      welcome2: "Jump, add clones, pinch to resize, and tap faces to customize.",
      welcome3: "Tap empty space to change everyone’s size or face together.",
      welcomeOk: "Got it",
      sensorNudge: "Please turn on the camera and GPS.",
      shareText: "Look at that runner racing past the window!",
      shareCopied: "Link copied",
      faceCapture: "Capture",
    },
    es: {
      language: "Idioma",
      backHome: "Volver",
      howto: "Cómo jugar",
      share: "Compartir",
      privacy: "Política de privacidad",
      contact: "Contacto",
      otherWorks: "Otros trabajos",
      howtoTitle: "Cómo jugar",
      howtoLead: "",
      howto1Title: "1. Activa la cámara y el GPS",
      howto1Body: "Activa la cámara y el GPS.",
      howto2Title: "2. Empieza a moverte",
      howto2Body: "Con la imagen en pantalla y el GPS, el corredor camina, corre o descansa.",
      howto3Title: "3. Salto, clones y cambio de cara",
      howto3Body: "Usa el botón ↑ para saltar. Añade clones con +, arrástralos, pellizca para cambiar el tamaño y toca una figura para personalizar. Toca el vacío para editar a todos.",
      howto4Title: "4. Pantalla completa",
      howto4Body: "El botón de pantalla completa cambia a la vista horizontal.",
      welcomeTitle: "Consejos rápidos",
      welcome1: "Activa la cámara y el GPS.",
      welcome2: "Salta, añade clones, pellizca el tamaño y toca caras para personalizar.",
      welcome3: "Toca el espacio vacío para cambiar tamaño o cara de todos.",
      welcomeOk: "Entendido",
      sensorNudge: "Activa la cámara y el GPS.",
      shareText: "¡Mira a ese corredor pasando por la ventana!",
      shareCopied: "Enlace copiado",
      faceCapture: "Capturar",
    },
    zh: {
      language: "语言",
      backHome: "返回",
      howto: "玩法",
      share: "分享",
      privacy: "隐私政策",
      contact: "联系",
      otherWorks: "其他作品",
      howtoTitle: "玩法说明",
      howtoLead: "",
      howto1Title: "1. 打开摄像头和 GPS",
      howto1Body: "请同时打开摄像头和 GPS。",
      howto2Title: "2. 开始移动",
      howto2Body: "根据画面影像和 GPS，小人会走、跑或休息。",
      howto3Title: "3. 跳跃、分身与换脸",
      howto3Body: "用 ↑ 按钮跳跃。用 + 添加分身，拖动、捏合缩放，点选人物改大小或脸。点空白可一起改。",
      howto4Title: "4. 全屏",
      howto4Body: "全屏按钮会切换为横屏显示。",
      welcomeTitle: "快速提示",
      welcome1: "请打开摄像头和 GPS。",
      welcome2: "跳跃、加分身、捏合缩放，点脸自定义。",
      welcome3: "点空白处可同时改大家的大小或脸。",
      welcomeOk: "知道了",
      sensorNudge: "请打开摄像头和 GPS。",
      shareText: "快看窗外那个奔跑的小人！",
      shareCopied: "链接已复制",
      faceCapture: "拍照",
    },
    ja: {
      language: "言語",
      backHome: "戻る",
      howto: "遊び方",
      share: "シェア",
      privacy: "プライバシーポリシー",
      contact: "お問い合わせ",
      otherWorks: "その他の作品",
      howtoTitle: "遊び方",
      howtoLead: "",
      howto1Title: "1. カメラとGPSをオンにしてください",
      howto1Body: "カメラとGPSの両方をオンにしてください。",
      howto2Title: "2. 動き出す",
      howto2Body: "画面の映像とGPSの情報からランナーが歩いたり走ったり休んだりします。",
      howto3Title: "3. ジャンプ・分身・顔変更",
      howto3Body: "↑ボタンで跳びます。＋で分身、ドラッグやピンチで位置・サイズ、タップで顔や大きさを変更。空白タップで全員まとめて変更。",
      howto4Title: "4. 全画面",
      howto4Body: "全画面表示ボタンで横向き表示になります。",
      welcomeTitle: "かんたんガイド",
      welcome1: "カメラとGPSをオンにしてください。",
      welcome2: "ジャンプ、分身追加、ピンチでサイズ、顔でカスタム。",
      welcome3: "空白をタップすると全員のサイズや顔をまとめて変更。",
      welcomeOk: "わかった",
      sensorNudge: "カメラ、GPSをオンにしてください",
      shareText: "車窓のランナー、見てみて！",
      shareCopied: "リンクをコピーしました",
      faceCapture: "撮影",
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
      if (pack[key] != null) {
        el.setAttribute("aria-label", pack[key]);
        el.setAttribute("title", pack[key]);
      }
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
