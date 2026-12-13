export const locales = { ru: "ru-RU", en: "en-US", zh: "zh-CN" };
const messages = {
  ru: {
    title: "Редактор озвучки",
    intro: "Выберите заводскую прошивку и звуковой файл для замены.",
    research: "Исследование",
    source: "Исходный код",
    uiLanguage: "Язык интерфейса",
    firmware: "Прошивка",
    catalog: "Из официального каталога",
    own: "Свой файл",
    model: "Наушники",
    language: "Язык прошивки",
    version: "Версия",
    loadStock: "Загрузить выбранную",
    stockDownload: "Скачать оригинал",
    compatibility: "Модели и возможности",
    offlineTools: "Офлайн-сборка: экспериментальные профили",
    originalOnly:
      "В браузере доступно скачивание оригинала. Экспериментальная офлайн-сборка — по инструкции.",
    stockSaved: "Оригинал проверен. Файл передан браузеру для сохранения.",
    pickBase: "Выбрать .bin",
    baseHint: "Используйте оригинальный, немодифицированный образ.",
    catalogLoading: "Загружаем каталог…",
    catalogScope: "Образы из официального PC-каталога MCHOSE.",
    russianPackStatus:
      "Русская озвучка проверена на X9 1003. V9 Pro 1015 ждёт проверки на гарнитуре. Для других версий русской сборки пока нет.",
    russianVoicePreset: "Русская · неофициальная",
    voicePresetPending: "требуется проверка",
    voicePresetDownload: "Скачать русскую прошивку",
    voicePresetAuthor: "Автор озвучки",
    voicePresetValidation: "Акт проверки X9",
    voicePresetSaved: "Русская прошивка проверена и передана браузеру для сохранения.",
    russianPackTesting: "Сообщить модель и результаты проверки",
    baseEmpty: "Прошивка ещё не выбрана",
    baseVerified: "База проверена",
    baseInspected: "Файл прочитан",
    baseDetail: "{model}, {version}. Контрольные суммы совпадают.",
    loadingBase: "Загружаем и проверяем прошивку…",
    baseReady: "Файлы прошивки прочитаны. Выберите звук для замены.",
    baseUnsupported:
      "Файлы доступны для просмотра. Пересборка этой модели пока не проверена и отключена.",
    catalogFailed: "Не удалось загрузить каталог. Можно выбрать свой файл.",
    corsFailed:
      "Браузер не смог скачать файл. Используйте «Скачать оригинал», затем выберите его в режиме «Свой файл».",
    unknown: "Не определено",
    detectedFiles: "Найденные звуки",
    noSounds: "Поддерживаемую файловую систему звуков найти не удалось.",
    target: "Заменить уведомление",
    chooseTarget: "Выберите файл уведомления",
    formatUnknown: "неизвестный формат",
    audition: "Прослушать оригинал",
    original: "Заводской звук",
    audio: "Ваш звук",
    drop: "Перетащите аудио или выберите файл",
    pickAudio: "Выбрать аудио",
    audioHint: "До 25 МБ. Подходят MP3 и WAV.",
    start: "Начало, с",
    end: "Конец, с",
    duration: "Длительность",
    seconds: "с",
    playClip: "Послушать фрагмент",
    waveHint:
      "Щелчок по волне задаёт начало фрагмента. Размер готового звука проверяется при сборке.",
    process: "Подготовить звук",
    processing: "Готовим и проверяем звук…",
    engineLoading: "Первый запуск: загружаем аудиодвижок (~31 МБ)…",
    engineFailed:
      "Не удалось запустить аудиодвижок. Проверьте соединение и повторите.",
    encodingFailed: "Аудиодвижок не смог обработать файл.",
    audioReading: "Читаем аудио…",
    audioReady: "Выберите начало и конец фрагмента.",
    audioBad: "Браузер не смог прочитать аудио. Попробуйте MP3 или WAV.",
    audioLarge: "Максимальный размер исходника — 25 МБ.",
    audioDuration: "Исходник должен длиться от 0,1 секунды до 10 минут.",
    needAudio: "Сначала выберите аудио.",
    prepared: "Результат после кодирования",
    preparedHint: "Звук после кодирования и проверки ACT.",
    preparedReady: "Звук готов. Прослушайте результат перед сборкой.",
    downloadAct: "Скачать ACT",
    build: "Собрать прошивку",
    building: "Собираем и проверяем образ…",
    needInputs:
      "Нужны проверенная заводская база, выбранный ресурс и подготовленный звук.",
    done: "Прошивка собрана",
    doneHint:
      "Скачайте файл и установите его через официальный обновлятор наушников.",
    download: "Скачать .bin",
    report: "Отчёт проверки",
    bytes: "байт",
    available: "Свободно в разделе",
    protected: "Программа, DSP, загрузчик и параметры сохранены.",
    resourcesKept: "Остальные звуки не изменены. Контрольные суммы проверены.",
    local:
      "Обработка выполняется в браузере. Ваши файлы не загружаются на сервер.",
    caution: "Перед установкой",
    cautionText:
      "Выбирайте гарнитуру, а не приёмник. Не прерывайте запись прошивки.",
    support:
      "Аппаратный тест: X9, 1003 EN, Power On. Остальные профили проверены программно.",
    pcm: "Если ранее ставили экспериментальный PCM-патч, сначала уточните восстановление заводского приложения.",
    instructions: "Инструкция",
    authors: "Участники",
    aiCredit: "Разработка при участии OpenAI Codex.",
    unofficial: "Неофициальный проект для гарнитур MCHOSE.",
    contactLead: "Вопросы и предложения можно отправить в",
    contactOr: "или в",
    ready: "Выберите базу прошивки и аудиофайл.",
    failed: "Операция не выполнена.",
    originalBusy: "Декодируем заводской звук…",
    originalReady: "Можно прослушать выбранный заводской файл.",
    inspection: "Список прочитан из образа. Названия уведомлений — справочные.",
    scanLimit: "Файл слишком большой для этой версии инспектора (до 16 МБ).",
    noModels: "В каталоге нет доступных гарнитур.",
    noBuild: "Пересборка доступна только для проверенного профиля.",
    previewFile: "Фрагмент",
    profile: "Поддержка своей озвучки",
    verifiedProfile: "Проверено: X9 1003 EN",
    inspectionOnly: "Просмотр и заводская прошивка",
    catalogError: "Прошивка недоступна для загрузки.",
  },
  en: {
    title: "Voice prompt editor",
    intro: "Select a factory image and the sound resource to replace.",
    research: "Research",
    source: "Source code",
    uiLanguage: "Interface language",
    firmware: "Firmware",
    catalog: "Official catalog",
    own: "Your file",
    model: "Headphones",
    language: "Firmware language",
    version: "Version",
    loadStock: "Load selected firmware",
    stockDownload: "Download original",
    compatibility: "Models and capabilities",
    offlineTools: "Offline tools: experimental profiles",
    originalOnly:
      "The browser offers original downloads. Experimental offline rebuilding is documented separately.",
    stockSaved:
      "Original verified. The file was sent to your browser for saving.",
    pickBase: "Choose .bin",
    baseHint: "Use an original, unmodified firmware image.",
    catalogLoading: "Loading catalog…",
    catalogScope: "Images from the official MCHOSE PC updater catalog.",
    russianPackStatus:
      "Russian prompts are headset-tested on X9 1003. V9 Pro 1015 still needs playback testing. Other versions do not have a Russian build yet.",
    russianVoicePreset: "Russian · Unofficial",
    voicePresetPending: "testing needed",
    voicePresetDownload: "Download Russian firmware",
    voicePresetAuthor: "Voice pack by",
    voicePresetValidation: "X9 test report",
    voicePresetSaved: "Russian firmware verified and sent to your browser for saving.",
    russianPackTesting: "Report your model and test results",
    baseEmpty: "No firmware selected",
    baseVerified: "Base verified",
    baseInspected: "Image inspected",
    baseDetail: "{model}, {version}. Checksums verified.",
    loadingBase: "Loading and checking firmware…",
    baseReady: "Firmware resources loaded. Choose the sound to replace.",
    baseUnsupported:
      "Resources are available for inspection. Rebuilding this model has not been validated and is disabled.",
    catalogFailed: "Catalog could not be loaded. You can use a local file.",
    corsFailed:
      "The browser could not fetch this file. Use “Download original”, then choose it under “Your file”.",
    unknown: "Unknown",
    detectedFiles: "Detected sounds",
    noSounds: "No supported sound filesystem was found.",
    target: "Notification to replace",
    chooseTarget: "Select a notification file",
    formatUnknown: "unknown format",
    audition: "Preview original",
    original: "Factory sound",
    audio: "Your audio",
    drop: "Drop audio here or choose a file",
    pickAudio: "Choose audio",
    audioHint: "Up to 25 MB. MP3 and WAV are supported.",
    start: "Start, s",
    end: "End, s",
    duration: "Duration",
    seconds: "s",
    playClip: "Play selection",
    waveHint:
      "Click the waveform to set the start. Encoded size is checked when building.",
    process: "Prepare audio",
    processing: "Encoding and checking audio…",
    engineLoading: "First use: loading the audio engine (~31 MB)…",
    engineFailed:
      "Could not start the audio engine. Check your connection and retry.",
    encodingFailed: "The audio engine could not process this file.",
    audioReading: "Reading audio…",
    audioReady: "Choose the start and end of your clip.",
    audioBad: "The browser could not read this audio. Try MP3 or WAV.",
    audioLarge: "Maximum source file size is 25 MB.",
    audioDuration: "The source must be between 0.1 seconds and 10 minutes.",
    needAudio: "Choose an audio file first.",
    prepared: "Encoded result",
    preparedHint: "Audio decoded from the validated ACT output.",
    preparedReady: "Audio is ready. Listen before building.",
    downloadAct: "Download ACT",
    build: "Build firmware",
    building: "Building and verifying the image…",
    needInputs:
      "A verified base, selected resource and prepared audio are required.",
    done: "Firmware built",
    doneHint:
      "Download the file and install it using the official headset updater.",
    download: "Download .bin",
    report: "Validation report",
    bytes: "bytes",
    available: "Free partition space",
    protected: "Program, DSP, bootloader and parameters are preserved.",
    resourcesKept: "Other sounds are unchanged. Checksums verified.",
    local: "Processing runs in your browser. Your files are not uploaded.",
    caution: "Before installing",
    cautionText:
      "Select the headset, not the receiver. Do not interrupt firmware writing.",
    support:
      "Hardware test: X9, 1003 EN, Power On. Other profiles have software validation only.",
    pcm: "If you previously installed the experimental PCM patch, check factory application restoration first.",
    instructions: "Instructions",
    authors: "Contributors",
    aiCredit: "Developed with assistance from OpenAI Codex.",
    unofficial: "Unofficial project for MCHOSE headsets.",
    contactLead: "Send questions and requests via",
    contactOr: "or",
    ready: "Choose a firmware base and an audio file.",
    failed: "The operation could not be completed.",
    originalBusy: "Decoding the factory sound…",
    originalReady: "The selected factory sound is ready to play.",
    inspection:
      "Resources are read from the image. Event labels are descriptive only.",
    scanLimit: "This inspector supports files up to 16 MB.",
    noModels: "No headset entries are available in the catalog.",
    noBuild: "Rebuilding is available only for a validated profile.",
    previewFile: "Selection",
    profile: "Custom voice support",
    verifiedProfile: "Validated: X9 1003 EN",
    inspectionOnly: "Inspection and stock firmware",
    catalogError: "Firmware download is unavailable.",
  },
  zh: {
    title: "提示音编辑器",
    intro: "选择原厂固件和要替换的声音资源。",
    research: "研究记录",
    source: "源代码",
    uiLanguage: "界面语言",
    firmware: "固件",
    catalog: "官方固件目录",
    own: "本地文件",
    model: "耳机型号",
    language: "固件语言",
    version: "版本",
    loadStock: "加载所选固件",
    stockDownload: "下载原始固件",
    compatibility: "型号与功能",
    offlineTools: "离线构建：实验性配置",
    originalOnly: "浏览器仅提供原始固件下载。实验性离线构建请参阅说明。",
    stockSaved: "原始固件已验证，文件已交给浏览器保存。",
    pickBase: "选择 .bin 文件",
    baseHint: "请使用未经修改的原始固件。",
    catalogLoading: "正在加载目录…",
    catalogScope: "镜像来自官方 MCHOSE PC 升级目录。",
    russianPackStatus:
      "X9 1003 的俄语提示音已通过实机验证。V9 Pro 1015 仍需验证播放。其他版本暂未提供俄语固件。",
    russianVoicePreset: "俄语 · 非官方",
    voicePresetPending: "待实机验证",
    voicePresetDownload: "下载俄语固件",
    voicePresetAuthor: "提示音作者",
    voicePresetValidation: "X9 测试报告",
    voicePresetSaved: "俄语固件已验证，并已交给浏览器保存。",
    russianPackTesting: "反馈耳机型号和测试结果",
    baseEmpty: "尚未选择固件",
    baseVerified: "基础固件已验证",
    baseInspected: "固件已读取",
    baseDetail: "{model}，{version}。校验通过。",
    loadingBase: "正在加载并检查固件…",
    baseReady: "已读取固件资源，请选择要替换的提示音。",
    baseUnsupported: "可以查看资源。此型号的固件重建尚未验证，因此已禁用。",
    catalogFailed: "无法加载目录，可以选择本地文件。",
    corsFailed:
      "浏览器无法获取文件。请先点击“下载原始固件”，然后在“本地文件”中选择它。",
    unknown: "未知",
    detectedFiles: "检测到的声音",
    noSounds: "未找到受支持的声音文件系统。",
    target: "要替换的提示音",
    chooseTarget: "请选择提示音文件",
    formatUnknown: "未知格式",
    audition: "试听原始声音",
    original: "原厂提示音",
    audio: "你的音频",
    drop: "将音频拖到这里，或选择文件",
    pickAudio: "选择音频",
    audioHint: "最大 25 MB，支持 MP3 和 WAV。",
    start: "开始时间（秒）",
    end: "结束时间（秒）",
    duration: "时长",
    seconds: "秒",
    playClip: "试听片段",
    waveHint: "点击波形设置开始时间。构建时会检查编码后的大小。",
    process: "生成提示音",
    processing: "正在编码并验证音频…",
    engineLoading: "首次使用：正在加载音频引擎（约 31 MB）…",
    engineFailed: "无法启动音频引擎，请检查网络后重试。",
    encodingFailed: "音频引擎无法处理此文件。",
    audioReading: "正在读取音频…",
    audioReady: "请选择片段的开始和结束时间。",
    audioBad: "浏览器无法读取此音频，请尝试 MP3 或 WAV。",
    audioLarge: "源文件最大为 25 MB。",
    audioDuration: "源音频时长须为 0.1 秒至 10 分钟。",
    needAudio: "请先选择音频。",
    prepared: "编码后的效果",
    preparedHint: "从已验证的 ACT 文件解码出的音频。",
    preparedReady: "提示音已生成，请先试听再构建固件。",
    downloadAct: "下载 ACT",
    build: "构建固件",
    building: "正在构建并验证固件…",
    needInputs: "需要已验证的基础固件、目标资源和生成的音频。",
    done: "固件已构建",
    doneHint: "下载文件，然后通过官方耳机升级工具安装。",
    download: "下载 .bin",
    report: "验证报告",
    bytes: "字节",
    available: "分区剩余空间",
    protected: "程序、DSP、引导程序和参数均保持原样。",
    resourcesKept: "其他声音未改变，校验已通过。",
    local: "所有处理均在浏览器中完成，不上传你的文件。",
    caution: "安装前须知",
    cautionText: "请选择耳机而非接收器，写入固件时不要中断连接。",
    support: "硬件验证：X9、英文 1003、开机音。其他配置仅经过软件验证。",
    pcm: "如果曾安装实验性 PCM 补丁，请先确认恢复原厂应用程序。",
    instructions: "操作说明",
    authors: "参与者",
    aiCredit: "开发由 OpenAI Codex 辅助完成。",
    unofficial: "面向 MCHOSE 耳机的非官方项目。",
    contactLead: "如有疑问或建议，请通过以下渠道联系：",
    contactOr: "或",
    ready: "请选择基础固件和音频文件。",
    failed: "操作未能完成。",
    originalBusy: "正在解码原厂声音…",
    originalReady: "可以试听所选原厂声音。",
    inspection: "资源直接读取自镜像，事件名称仅供参考。",
    scanLimit: "此版本检查器支持最大 16 MB 的文件。",
    noModels: "目录中没有可用的耳机固件。",
    noBuild: "仅已验证的配置支持重建固件。",
    previewFile: "片段",
    profile: "自定义提示音支持",
    verifiedProfile: "已验证：X9 英文 1003",
    inspectionOnly: "仅查看与原厂固件",
    catalogError: "无法下载固件。",
  },
};
let language = "ru";
export function setLanguage(value) {
  language = Object.hasOwn(messages, value) ? value : "en";
}
export const getLanguage = () => language;
export function t(key, args = {}) {
  return (messages[language][key] || messages.en[key] || key).replace(
    /\{(\w+)\}/g,
    (_, k) => args[k] ?? `{${k}}`,
  );
}
const voiceNames = {
  V_POWON: ["Включение", "Power on", "开机"],
  V_POWOFF: ["Выключение", "Power off", "关机"],
  V_BATLOW: ["Низкий заряд", "Low battery", "电量低"],
  V_BT: ["Bluetooth", "Bluetooth", "蓝牙模式"],
  V_USB: ["USB / приёмник", "USB / receiver", "USB / 接收器"],
  V_BTCNT: ["Bluetooth подключён", "Bluetooth connected", "蓝牙已连接"],
  V_BTCNT2: ["Второе подключение", "Second connection", "第二个连接"],
  V_BTDSC: ["Bluetooth отключён", "Bluetooth disconnected", "蓝牙已断开"],
  V_BTDISC: ["Обнаружение Bluetooth", "Bluetooth discovery", "蓝牙发现"],
  V_BTPRMD: ["Сопряжение Bluetooth", "Bluetooth pairing", "蓝牙配对"],
  V_MAXVOL: ["Максимальная громкость", "Maximum volume", "最大音量"],
  V_MICON: ["Микрофон включён", "Microphone on", "麦克风已开启"],
  V_MICOFF: ["Микрофон выключен", "Microphone off", "麦克风已关闭"],
  V_NXTMUS: ["Следующий трек", "Next track", "下一曲"],
  V_PRVMUS: ["Предыдущий трек", "Previous track", "上一曲"],
  V_PAIR: ["Сопряжение", "Pairing", "配对"],
  V_PLAY: ["Воспроизведение", "Playback", "播放"],
  V_USBDIS: ["USB отключён", "USB disconnected", "USB 已断开"],
};
export function voiceLabel(name) {
  const key = name.replace(/\.\w+$/, "");
  return voiceNames[key]?.[["ru", "en", "zh"].indexOf(language)] || name;
}
voiceNames.V_BATTLO = ["Очень низкий заряд", "Very low battery", "电量极低"];
Object.assign(messages.ru, {
  staticProfile: "Структура проверена. На устройстве не тестировалось.",
  selectDownloaded: "После скачивания выберите файл .bin.",
});
Object.assign(messages.en, {
  staticProfile: "Structure validated. Not tested on a device.",
  selectDownloaded: "After downloading, choose the .bin file.",
});
Object.assign(messages.zh, {
  staticProfile: "结构已验证，尚未进行设备实测。",
  selectDownloaded: "下载后请选择 .bin 文件。",
});
Object.assign(messages.ru, {
  foreignFirmware: "Международный вариант",
  defaultFirmware: "Основной вариант",
  unknownFirmware: "Язык не указан",
  stockSource: "Файл на сервере MCHOSE",
  selectDownloaded:
    "После скачивания нажмите «Выбрать .bin». Официальный сервер не разрешает сайту читать файл напрямую.",
  tooLong: "Звук не помещается в штатный раздел. Сократите фрагмент.",
  badChecksum: "Файл повреждён или не прошёл проверку контрольных сумм.",
  unsupportedBase:
    "Структура этого файла не поддерживается. Выберите оригинальную совместимую прошивку.",
});
Object.assign(messages.en, {
  foreignFirmware: "International variant",
  defaultFirmware: "Default variant",
  unknownFirmware: "Language unspecified",
  stockSource: "File on the MCHOSE server",
  selectDownloaded:
    "After downloading, click “Choose .bin”. The official server does not allow this site to read the file directly.",
  tooLong: "The sound does not fit the original partition. Shorten the clip.",
  badChecksum: "The file is damaged or failed checksum verification.",
  unsupportedBase:
    "This file structure is not supported. Choose a compatible original firmware image.",
});
Object.assign(messages.zh, {
  foreignFirmware: "国际版本",
  defaultFirmware: "默认版本",
  unknownFirmware: "未注明语言",
  stockSource: "MCHOSE 服务器上的文件",
  selectDownloaded:
    "下载后请点击“选择 .bin 文件”。官方服务器不允许此网站直接读取固件。",
  tooLong: "声音超出了原分区容量，请缩短片段。",
  badChecksum: "文件已损坏或未通过校验。",
  unsupportedBase: "不支持此文件结构，请选择兼容的原厂固件。",
});

Object.assign(messages.ru, {
  pcUpdater: "Официальный обновлятор для ПК",
  riskTitle: "Риск установки.",
  riskNotice:
    "Изменённая прошивка может нарушить работу устройства. Проект предоставляется «как есть», без гарантий; использование — на ваш риск.",
  disclaimer: "Условия использования",
});

Object.assign(messages.en, {
  pcUpdater: "Official PC updater",
  riskTitle: "Installation risk.",
  riskNotice:
    "Modified firmware may render the device inoperable. The project is provided as is, without warranties; use it at your own risk.",
  disclaimer: "Risk and warranty notice",
});

Object.assign(messages.zh, {
  pcUpdater: "官方 PC 升级工具",
  riskTitle: "安装风险。",
  riskNotice:
    "修改后的固件可能导致设备无法使用。本项目按现状提供，不提供保证，使用风险由使用者承担。",
  disclaimer: "风险与免责声明",
});

Object.assign(messages.ru, {
  pageTitle: "Кастомные звуки MCHOSE V9 Pro, V9 Turbo и X9 | Voice Lab",
  pageDescription:
    "Кастомная озвучка MCHOSE V9 Pro, V9 Turbo+, V9 Turbo, X9 и G9 Pro: обрезка аудио, AAC/ACT и сборка прошивки в браузере.",
});

Object.assign(messages.en, {
  pageTitle: "Custom sounds for MCHOSE V9 Pro, V9 Turbo & X9 | Voice Lab",
  pageDescription:
    "Custom voice prompts for MCHOSE V9 Pro, V9 Turbo+, V9 Turbo, X9 and G9 Pro. Trim audio, encode AAC/ACT and build firmware locally in your browser.",
});

Object.assign(messages.zh, {
  pageTitle: "MCHOSE V9 Pro、V9 Turbo、X9 自定义提示音 | Voice Lab",
  pageDescription:
    "为 MCHOSE V9 Pro、V9 Turbo+、V9 Turbo、X9 和 G9 Pro 制作自定义提示音。在浏览器中裁剪音频、编码 AAC/ACT 并构建固件。",
});

Object.assign(messages.ru, {
  bindingsTitle: "Кнопки · экспериментальный редактор",
  bindingsUnavailable:
    "Настройка кнопок доступна только для оригинальной X9 EN 1003. Загрузите её выше. Озвучка других поддерживаемых моделей редактируется как раньше.",
  bindingsScope:
    "Назначьте действия для G и Mic. Можно собрать только бинды или добавить их к выбранному звуку. Новые бинды пока не проверены на наушниках; названия функций сопоставлены с официальной инструкцией.",
  bindingsPowerNotice:
    "Power полностью защищена. Заводские записи питания, комбинация сопряжения и настройки таймеров сохраняются и повторно проверяются в собранном файле.",
  bindingsTiming:
    "Время удержаний остаётся заводским. Для 3–5 кликов поддержка найдена в программе, но задержки и поведение новых назначений требуют проверки на устройстве.",
  bindingsResearch: "Разбор таблицы кнопок и ограничения",
  bindingsButton: "Кнопка",
  bindingsGesture: "Нажатие",
  bindingsAction: "Что делает",
  bindingPower: "Power 🔒",
  bindingPowerGestures: "Все штатные жесты",
  bindingPowerLocked: "Заводское управление · изменение запрещено",
  bindingG: "G / Mode",
  bindingMic: "Mic",
  bindingFactory: "Заводское",
  gesture_single: "Одно",
  gesture_double: "Два",
  gesture_triple: "Три",
  gesture_four: "Четыре",
  gesture_five: "Пять",
  gesture_hold: "Удержание",
  bindAction_play: "Воспроизведение / пауза",
  bindAction_connection: "Смена подключения",
  bindAction_soundMode: "Game 1 / Game 2 / Music",
  bindAction_microphone: "Микрофон вкл. / выкл.",
  bindAction_calls: "Ответ / завершение звонка",
  bindAction_reject: "Отклонение звонка",
  bindAction_none: "Без отдельного назначения",
  bindingsProtected:
    "Питание и сопряжение сохранены. Исполняемый код, загрузчик и параметры разделов не изменены.",
  bindingsResources:
    "Изменена только таблица кнопок внутри приложения и, если выбран, звуковой ресурс. Проверки целостности пройдены.",
});
Object.assign(messages.en, {
  bindingsTitle: "Buttons · experimental editor",
  bindingsUnavailable:
    "Button editing requires the original X9 EN 1003 image. Load it above. Audio editing for other supported models is unchanged.",
  bindingsScope:
    "Assign actions to G and Mic. Build bindings alone or combine them with the selected sound. Custom bindings have no hardware validation; action names are correlated with the official manual.",
  bindingsPowerNotice:
    "Power is locked. Factory power bindings, the pairing combination and timing settings are retained and checked again in the rebuilt image.",
  bindingsTiming:
    "Hold durations remain factory-original. The program recognizes 3–5 clicks, but latency and custom behavior still require device testing.",
  bindingsResearch: "Button-table research and limits",
  bindingsButton: "Button",
  bindingsGesture: "Gesture",
  bindingsAction: "Action",
  bindingPower: "Power 🔒",
  bindingPowerGestures: "All factory gestures",
  bindingPowerLocked: "Factory control · editing locked",
  bindingG: "G / Mode",
  bindingMic: "Mic",
  bindingFactory: "Factory",
  gesture_single: "Single click",
  gesture_double: "Double click",
  gesture_triple: "Triple click",
  gesture_four: "Four clicks",
  gesture_five: "Five clicks",
  gesture_hold: "Hold",
  bindAction_play: "Play / pause",
  bindAction_connection: "Switch connection",
  bindAction_soundMode: "Game 1 / Game 2 / Music",
  bindAction_microphone: "Microphone on / off",
  bindAction_calls: "Answer / end call",
  bindAction_reject: "Reject call",
  bindAction_none: "No separate assignment",
  bindingsProtected:
    "Power and pairing retained. Executable instructions, bootloader and partition parameters are unchanged.",
  bindingsResources:
    "Only the application key table and, if selected, the sound resource were edited. Integrity checks passed.",
});
Object.assign(messages.zh, {
  bindingsTitle: "按键 · 实验性编辑器",
  bindingsUnavailable:
    "按键编辑仅支持原始 X9 英文 1003 固件，请先在上方加载。其他支持型号的提示音编辑功能不变。",
  bindingsScope:
    "为 G 和 Mic 分配操作。可单独构建按键固件，也可与所选提示音一起构建。自定义按键尚未经过实机验证；功能名称根据官方说明书对应。",
  bindingsPowerNotice:
    "电源键已锁定。保留出厂电源映射、配对组合和计时设置，并在构建结果中再次校验。",
  bindingsTiming:
    "长按时长保持出厂设置。程序中存在三至五击事件，但新映射的延迟及实际行为仍需实机验证。",
  bindingsResearch: "按键表研究与限制",
  bindingsButton: "按键",
  bindingsGesture: "操作",
  bindingsAction: "功能",
  bindingPower: "电源 🔒",
  bindingPowerGestures: "所有出厂操作",
  bindingPowerLocked: "出厂控制 · 禁止修改",
  bindingG: "G / 模式",
  bindingMic: "麦克风",
  bindingFactory: "出厂设置",
  gesture_single: "单击",
  gesture_double: "双击",
  gesture_triple: "三击",
  gesture_four: "四击",
  gesture_five: "五击",
  gesture_hold: "长按",
  bindAction_play: "播放 / 暂停",
  bindAction_connection: "切换连接模式",
  bindAction_soundMode: "游戏 1 / 游戏 2 / 音乐",
  bindAction_microphone: "麦克风开 / 关",
  bindAction_calls: "接听 / 挂断",
  bindAction_reject: "拒接电话",
  bindAction_none: "无单独映射",
  bindingsProtected:
    "电源及配对功能已保留。可执行指令、引导程序和分区参数未更改。",
  bindingsResources:
    "仅修改了应用内的按键表，以及所选提示音资源。完整性校验已通过。",
});

Object.assign(messages.ru, {
  bindingsScope:
    "Выберите кнопку, жест и действие справа. Доступны 16 штатных действий: медиа, звонки и функции наушников. Можно собрать бинды отдельно или вместе со звуком. Новые назначения ещё не проверены на устройстве.",
  bindingsStepButton: "1. Кнопка",
  bindingsStepGesture: "2. Нажатие",
  bindingsStepAction: "3. Действие",
  bindingsSelectionHint:
    "Выбор кнопки и жеста не меняет прошивку. Назначение меняется при выборе действия справа.",
  bindingsEdits: "Ваши изменения",
  bindingsNoEdits: "Все назначения заводские.",
  bindingsRestore: "Вернуть заводское",
  bindingsFactoryHint:
    "Сохраняется исходная запись выбранного жеста. Удержания и интервалы между кликами остаются заводскими.",
  bindingsScopeMedia:
    "Штатное управление медиаплеером. Телефон или ПК и активный плеер решают, как выполнить команду.",
  bindingsScopeCall:
    "Действие для входящего или активного звонка. Вне соответствующего состояния оно может игнорироваться.",
  bindingsScopeVolume:
    "Громкость текущего аудиорежима. Синхронизация с устройством зависит от подключения.",
  bindingsScopeAssistant:
    "Штатный запрос голосового помощника через HFP. Требуется поддержка телефона; прошивка не выбирает конкретное приложение.",
  bindingsScopeLocal:
    "Штатная функция наушников. Доступность зависит от текущего режима подключения.",
  bindAction_previous: "Предыдущий трек",
  bindAction_next: "Следующий трек",
  bindAction_volumeUp: "Громкость +",
  bindAction_volumeDown: "Громкость −",
  bindAction_callVolumeUp: "Громкость звонка +",
  bindAction_callVolumeDown: "Громкость звонка −",
  bindAction_answer: "Ответить на звонок",
  bindAction_hangup: "Завершить звонок",
  bindAction_assistantStart: "Запросить голосового помощника",
  bindAction_assistantStop: "Остановить голосового помощника",
  bindAction_rgb: "Подсветка вкл. / выкл.",
  bindAction_power: "Включение / выключение питания 🔒",
  bindAction_service: "Защищённое заводское действие",
});
Object.assign(messages.en, {
  bindingsScope:
    "Choose a button, gesture and action on the right. There are 16 native media, call and headset actions. Build bindings alone or combine them with audio. New assignments have no hardware validation.",
  bindingsStepButton: "1. Button",
  bindingsStepGesture: "2. Gesture",
  bindingsStepAction: "3. Action",
  bindingsSelectionHint:
    "Selecting a button or gesture does not edit the firmware. Choose an action on the right to change its assignment.",
  bindingsEdits: "Your changes",
  bindingsNoEdits: "All assignments are factory-original.",
  bindingsRestore: "Restore factory",
  bindingsFactoryHint:
    "Keep the original entry for this gesture. Hold durations and multi-click timing remain factory-original.",
  bindingsScopeMedia:
    "Native media control. The phone or PC and the active player determine how to handle the command.",
  bindingsScopeCall:
    "For an incoming or active call. The action may be ignored outside its applicable call state.",
  bindingsScopeVolume:
    "Volume for the current audio mode. Host volume synchronization depends on the connection.",
  bindingsScopeAssistant:
    "Native HFP voice-assistant request. The phone must support it; firmware does not select a specific app.",
  bindingsScopeLocal:
    "Native headset function. Availability depends on the current connection mode.",
  bindAction_previous: "Previous track",
  bindAction_next: "Next track",
  bindAction_volumeUp: "Volume up",
  bindAction_volumeDown: "Volume down",
  bindAction_callVolumeUp: "Call volume up",
  bindAction_callVolumeDown: "Call volume down",
  bindAction_answer: "Answer call",
  bindAction_hangup: "End call",
  bindAction_assistantStart: "Request voice assistant",
  bindAction_assistantStop: "Stop voice assistant",
  bindAction_rgb: "Lighting on / off",
  bindAction_power: "Power on / off 🔒",
  bindAction_service: "Protected factory action",
});
Object.assign(messages.zh, {
  bindingsScope:
    "依次选择按键、操作，再从右侧选择功能。提供 16 项原生媒体、通话及耳机功能。可单独构建按键，也可与提示音一起构建。新映射尚无实机验证。",
  bindingsStepButton: "1. 按键",
  bindingsStepGesture: "2. 操作",
  bindingsStepAction: "3. 功能",
  bindingsSelectionHint:
    "选择按键或操作不会修改固件；在右侧选择功能后才会更改映射。",
  bindingsEdits: "已修改的映射",
  bindingsNoEdits: "全部使用出厂映射。",
  bindingsRestore: "恢复出厂映射",
  bindingsFactoryHint: "保留此操作的原始配置。长按及连击时间保持出厂设置。",
  bindingsScopeMedia:
    "原生媒体控制。手机、电脑及当前播放器决定如何处理该命令。",
  bindingsScopeCall: "适用于来电或通话状态；不满足条件时可能被忽略。",
  bindingsScopeVolume:
    "调节当前音频模式的音量，是否同步设备音量取决于连接方式。",
  bindingsScopeAssistant:
    "原生 HFP 语音助手请求，需要手机支持；固件无法指定打开某个应用。",
  bindingsScopeLocal: "耳机原生功能，是否可用取决于当前连接模式。",
  bindAction_previous: "上一曲",
  bindAction_next: "下一曲",
  bindAction_volumeUp: "音量增加",
  bindAction_volumeDown: "音量减小",
  bindAction_callVolumeUp: "通话音量增加",
  bindAction_callVolumeDown: "通话音量减小",
  bindAction_answer: "接听电话",
  bindAction_hangup: "挂断电话",
  bindAction_assistantStart: "请求语音助手",
  bindAction_assistantStop: "停止语音助手",
  bindAction_rgb: "灯光开 / 关",
  bindAction_power: "开机 / 关机 🔒",
  bindAction_service: "受保护的出厂操作",
});

Object.assign(messages.ru, {
  baseHint:
    "Оригинальная или совместимая кастомная прошивка. Код, загрузчик и параметры устройства должны оставаться совместимыми.",
  customBaseReady:
    "Кастомная прошивка проверена. Существующие звуки и бинды сохранены; можно вносить новые изменения.",
  bindingsUnavailable:
    "Загрузите совместимую прошивку AAC/ACT: X9, G9 Pro, V9 Pro, V9 Turbo или V9 Turbo+. Форматы других моделей пока требуют отдельного разбора кнопок.",
  bindingsScope:
    "Выберите кнопку, жест и действие. Кнопки, функции и заводские назначения определяются профилем модели. Можно изменить бинды готовой кастомной сборки, сохранив её звуки. Аппаратная проверка новых назначений ещё требуется.",
  bindingPower: "Power",
  bindingPowerLocked:
    "Штатное удержание включения/выключения защищено. Клики Power можно переназначать.",
  bindingsPowerNotice:
    "Защищены включение/выключение, комбинация сопряжения и таймеры. Клики Power доступны для изменения. Проверки выполняются и для загруженной, и для собранной прошивки.",
  bindingsKeepLoaded: "Оставить загруженное",
  bindingsFactoryTiming: "заводская длительность",
  bindingsRestore: "Отменить изменение",
  bindingsNoEdits:
    "Новых изменений нет. Сохраняются назначения загруженной прошивки.",
  bindingsFactoryHint:
    "«Оставить загруженное» сохраняет текущий бинд. «Заводское» восстанавливает исходное назначение только этого жеста, не затрагивая звуки.",
});
Object.assign(messages.en, {
  baseHint:
    "Original or compatible custom firmware. Executable code, bootloader and device parameters must remain compatible.",
  customBaseReady:
    "Custom firmware verified. Existing sounds and bindings are retained; further edits are available.",
  bindingsUnavailable:
    "Load compatible AAC/ACT firmware: X9, G9 Pro, V9 Pro, V9 Turbo or V9 Turbo+. Other model formats require separate button analysis.",
  bindingsScope:
    "Choose a button, gesture and action. Buttons, available functions and factory assignments are model-specific. Edit an existing custom image while retaining its sounds. New assignments still require hardware testing.",
  bindingPower: "Power",
  bindingPowerLocked:
    "The factory power-on/off hold is protected. Power clicks can be reassigned.",
  bindingsPowerNotice:
    "Power on/off, pairing and timing configuration are protected. Power clicks are editable. Both loaded and rebuilt images are verified.",
  bindingsKeepLoaded: "Keep loaded",
  bindingsFactoryTiming: "factory duration",
  bindingsRestore: "Discard edit",
  bindingsNoEdits:
    "No new edits. The loaded firmware assignments are retained.",
  bindingsFactoryHint:
    "Keep loaded retains the current binding. Factory restores only this gesture to its original assignment without replacing sounds.",
});
Object.assign(messages.zh, {
  baseHint:
    "原始或兼容的自定义固件。可执行代码、引导程序及设备参数必须保持兼容。",
  customBaseReady: "自定义固件校验通过。已保留现有提示音和按键，可继续修改。",
  bindingsUnavailable:
    "请加载兼容的 AAC/ACT 固件：X9、G9 Pro、V9 Pro、V9 Turbo 或 V9 Turbo+。其他格式仍需单独分析按键。",
  bindingsScope:
    "选择按键、操作及功能。可用按键、功能和原始映射根据型号确定。可编辑现有自定义固件并保留其提示音。新映射仍需实机测试。",
  bindingPower: "电源",
  bindingPowerLocked: "开关机长按受保护，电源键的点击操作可以重新分配。",
  bindingsPowerNotice:
    "保护开关机、配对及计时设置。电源键点击可修改。加载和构建的固件均会校验。",
  bindingsKeepLoaded: "保留已加载配置",
  bindingsFactoryTiming: "出厂时长",
  bindingsRestore: "取消本次修改",
  bindingsNoEdits: "没有新修改，保留所加载固件的映射。",
  bindingsFactoryHint:
    "保留已加载配置会保留当前映射；出厂设置仅恢复此操作，不替换提示音。",
});
