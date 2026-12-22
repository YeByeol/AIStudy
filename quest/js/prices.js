/* One price line per product, read by every shop. Checked against official pages on 2026-12-22.
   Each row: [tag, line on screen, official page]. Tags: free, some (free up to a limit), paid.
   Details and quotes: docs/brainstorm/2026-12-22-price-check.md. When a price changes, edit only this file. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var CHECKED = '2026-12-22';

  var CLAUDE = 'https://claude.com/pricing', HELP = 'https://support.claude.com/en/articles/', GOOGLE = 'https://support.google.com/', GIT = 'https://github.com/';
  var SKILLS = HELP + '12512180-use-skills-in-claude', GPT = 'https://chatgpt.com/pricing/';
  var LIMIT = '무료에서도 돼요. 한도가 있어요', AI_EXTRA = '무료로 써요. AI 요금은 따로예요', APP_FREE = '앱은 무료, AI 사용료는 따로예요', TOOL_FREE = '프로그램은 무료, AI 사용료는 따로예요';
  var DOC = ['some', '코드 실행을 켜면 무료에서도 돼요', HELP + '12111783-create-and-edit-files-with-claude'];
  var EXAMPLE = ['some', 'Claude 무료에서도 켤 수 있어요', SKILLS];
  var OWN = ['some', 'Claude 무료에서도 직접 올릴 수 있어요', SKILLS];
  var CONNECT = 'Claude 무료에서도 연결돼요';

  var ROWS = {
    // Apps
    chatgpt: ['some', '무료예요. 파일과 그림은 한도가 있어요', GPT],
    claude: ['some', '무료로 써요. 쓰는 양에 한도가 있어요', CLAUDE],
    gemini: ['some', '무료로 써요. 모델은 자동으로 정해져요', GOOGLE + 'gemini/answer/17004136'],
    perplexity: ['some', '무료예요. 깊게 찾는 검색은 적게 돼요', 'https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you'],
    notebook: ['some', '무료예요. 자료 수와 양에 한도가 있어요', GOOGLE + 'gemininotebook/answer/16213268'],
    // Skills
    word: DOC, ppt: DOC, excel: DOC, claudedoc: DOC,
    comms: EXAMPLE, poster: EXAMPLE, theme: EXAMPLE, creator: EXAMPLE, cdesign: EXAMPLE,
    mine: OWN, mysum: OWN,
    gemskill: ['some', LIMIT, GOOGLE + 'gemini/answer/16275805'],
    front: ['some', 'Claude 무료에서도 넣을 수 있어요', 'https://claude.com/docs/plugins/overview.md'],
    // Agents
    gptdr: ['some', '무료는 쓸 수 있는 양이 적어요', GPT],
    gemdr: ['some', '무료에서도 돼요. 붐비면 제한돼요', GOOGLE + 'gemini/answer/16275805'],
    cldr: ['paid', '유료에서만 쓸 수 있어요', HELP + '11088861-using-research-on-claude'],
    work: ['some', '무료는 데스크톱 앱에서만 돼요', 'https://openai.com/index/chatgpt-for-your-most-ambitious-work/'],
    cowork: ['paid', '유료에서만 쓸 수 있어요', HELP + '13345190-get-started-with-cowork'],
    chrome: ['paid', '유료에서만 쓸 수 있어요', HELP + '12012173-get-started-with-claude-in-chrome'],
    codex: ['some', LIMIT, 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan'],
    code: ['paid', '유료에서만 쓸 수 있어요', CLAUDE],
    // Automation and bots
    gpts: ['some', '무료는 하루 한 번, 세 개까지예요', 'https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt'],
    zap: ['some', '무료는 한 달에 작업 100개까지예요', 'https://zapier.com/pricing'],
    n8n: ['free', '직접 설치하면 무료, 맡겨 쓰면 유료예요', 'https://docs.n8n.io/hosting/community-edition-features/'],
    dots: ['paid', 'ChatGPT Plus 요금제부터 쓸 수 있어요', 'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot'],
    grokbot: ['paid', 'Premium 요금제부터 쓸 수 있어요', 'https://docs.grok.com/x-subscription/pricing'],
    pickle: ['some', '무료로 써요. 하루에 쓸 양이 있어요', 'https://pickle.com/help-center'],
    muse: ['some', '기본은 무료, 더 쓰면 유료예요', 'https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/'],
    hermes: ['free', TOOL_FREE, GIT + 'NousResearch/hermes-agent'],
    claw: ['free', TOOL_FREE, GIT + 'openclaw/openclaw'],
    orcabot: ['free', APP_FREE, 'https://orca.dev/docs/bots'],
    // Working with several AIs, harnesses
    second: ['free', '쓰던 요금제 그대로예요', CLAUDE],
    orca: ['free', APP_FREE, GIT + 'stablyai/orca'],
    paseo: ['free', APP_FREE, GIT + 'getpaseo/paseo'],
    herdr: ['free', APP_FREE, 'https://herdr.dev/download'],
    omh: ['free', '스킬은 무료, AI 사용료는 따로예요', GIT + 'witt3rd/oh-my-hermes'],
    ag: ['some', '무료로 써요. 더 쓰면 유료예요', 'https://antigravity.google/pricing'],
    oc: ['some', '무료 두뇌도 있어요. 더 쓰면 유료예요', 'https://opencode.ai/docs/zen/'],
    kiro: ['some', '무료는 한 달에 50크레딧까지예요', 'https://kiro.dev/pricing/'],
    pi: ['free', TOOL_FREE, GIT + 'earendil-works/pi'],
    omp: ['free', TOOL_FREE, GIT + 'can1357/oh-my-pi'],
    // MCP connections: the line is about the app's own plan and the Claude plan it needs
    drive: ['free', CONNECT, 'https://claude.com/docs/connectors/google/drive.md'],
    office: ['free', CONNECT, 'https://claude.com/docs/connectors/microsoft/365.md'],
    mail: ['free', CONNECT, 'https://claude.com/docs/connectors/google/gmail.md'],
    calendar: ['free', CONNECT, 'https://claude.com/docs/connectors/google/calendar.md'],
    slack: ['paid', 'Claude 팀·기업 요금제에서만 연결돼요', 'https://claude.com/docs/connectors/slack.md'],
    notion: ['some', '무료에서도 돼요. 일부 기능은 유료예요', 'https://developers.notion.com/guides/mcp/get-started-with-mcp'],
    canva: ['some', '무료에서도 돼요. 일부 기능은 유료예요', 'https://www.canva.dev/docs/apps/mcp/tools/'],
    gamma: ['some', '무료 크레딧은 처음 한 번만 받아요', 'https://help.gamma.app/en/articles/7834324-how-do-ai-credits-work-in-gamma'],
    figma: ['some', '무료는 한 달에 스무 번까지 읽어요', 'https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/'],
    adobe: ['some', '무료로 시작해요. 로그인하면 더 돼요', 'https://developer.adobe.com/adobe-for-creativity/'],
    higgs: ['paid', '만들 때마다 유료 크레딧이 들어요', 'https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp'],
    eleven: ['some', '무료로 쓸 수 있는 양이 매달 있어요', 'https://elevenlabs.io/pricing'],
    shadcn: ['free', '무료예요. 계정도 필요 없어요', 'https://ui.shadcn.com/docs/mcp'],
    play: ['free', '무료예요. 계정도 필요 없어요', GIT + 'microsoft/playwright-mcp'],
    pixellab: ['some', '무료 체험이 있고, 그다음은 유료예요', 'https://www.pixellab.ai/docs/faq'],
    meshy: ['some', '무료 크레딧을 매달 줘요. 만들 때 써요', 'https://www.meshy.ai/pricing'],
    blender: ['free', TOOL_FREE, 'https://claude.com/connectors/blender'],
    unity: ['free', '잇는 도구는 무료, AI 사용료는 따로예요', 'https://unity.com/features/ai'],
    supabase: ['some', '무료는 두 개까지, 일주일 안 쓰면 멈춰요', 'https://supabase.com/pricing'],
    stripe: ['free', '연결은 무료, 결제마다 수수료가 있어요', 'https://docs.stripe.com/mcp'],
    sentry: ['some', LIMIT, 'https://sentry.io/pricing/'],
    // Keeping the bag light, memory
    newchat: ['free', '무료에서도 돼요', CLAUDE],
    room: ['some', '무료는 다섯 개까지 만들어요', HELP + '9517075-what-are-projects'],
    switchoff: ['free', '요금과 상관없이 돼요', HELP + '10166901-use-google-workspace-connectors'],
    caveman: ['free', AI_EXTRA, GIT + 'JuliusBrussee/caveman'],
    ponytail: ['free', AI_EXTRA, GIT + 'DietrichGebert/ponytail'],
    ctxmode: ['free', AI_EXTRA, GIT + 'mksglu/context-mode'],
    graft: ['free', '무료로 써요', GIT + 'trailhq/Trail-Code'],
    rtk: ['free', '무료로 써요. 유료판도 있어요', GIT + 'rtk-ai/rtk'],
    usage: ['paid', 'Claude는 유료에서 보여요', HELP + '9797557'],
    ctxcmd: ['paid', '유료인 Claude Code에 들어 있어요', 'https://code.claude.com/docs/en/commands.md'],
    ccusage: ['free', '무료로 써요', GIT + 'ccusage/ccusage'],
    appmem: ['free', 'Claude는 무료에서도 돼요', HELP + '11817273'],
    mindmap: ['some', LIMIT, GOOGLE + 'gemininotebook/answer/16212283'],
    obsidian: ['free', '무료로 써요. 동기화는 유료예요', 'https://obsidian.md/pricing'],
    llmwiki: ['free', '방법은 무료, AI 요금은 따로예요', 'https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f'],
    cmem: ['free', '무료로 써요. 클라우드 동기화는 유료예요', 'https://cmem.ai/pricing'],
    graphify: ['free', AI_EXTRA, GIT + 'Graphify-Labs/graphify'],
    pageindex: ['free', AI_EXTRA, GIT + 'VectifyAI/PageIndex'],
    byterover: ['free', '기본은 무료, AI 요금은 따로예요', 'https://docs.byterover.dev/'],
    mem0: ['some', '무료로 시작해요. 한 달에 쓸 양이 있어요', 'https://mem0.ai/pricing'],
    graphiti: ['free', AI_EXTRA, GIT + 'getzep/graphiti'],
    letta: ['some', '봇 세 개까지 무료, AI 요금은 따로예요', 'https://docs.letta.com/pricing'],
    // Workshops
    fslides: ['free', AI_EXTRA, GIT + 'zarazhangrui/frontend-slides'],
    gptimg: ['some', LIMIT, GPT],
    banana: ['some', LIMIT, GOOGLE + 'gemini/answer/16275805'],
    hyper: ['free', '기본 도구는 무료예요. 유료판도 있어요', GIT + 'heygen-com/hyperframes'],
    remotion: ['some', '개인과 세 명 이하 회사는 무료예요', GIT + 'remotion-dev/remotion/blob/main/LICENSE.md'],
    gsap: ['free', '무료예요. 일에 써도 돼요', 'https://gsap.com/community/standard-license/'],
    vercel: ['some', '개인용은 무료, 일에 쓰면 유료예요', 'https://vercel.com/legal/terms'],
    artifact: ['some', LIMIT, HELP + '9487310'],
    gcanvas: ['some', '무료로 써요. 더 좋은 두뇌는 유료예요', GOOGLE + 'gemini/answer/16275805'],
    phaser: ['free', '무료예요. 일에 써도 돼요', GIT + 'phaserjs/phaser'],
    lovable: ['some', '무료로 써요. 하루에 쓸 양이 있어요', 'https://docs.lovable.dev/introduction/plans-and-credits'],
    v0: ['some', '무료로 써요. 하루에 쓸 양이 있어요', 'https://v0.app/pricing'],
    aistudio: ['some', '유료 열쇠를 잇기 전까지 무료예요', 'https://ai.google.dev/gemini-api/docs/billing'],
    expo: ['some', '도구는 무료, 앱 가게 등록비는 따로예요', 'https://docs.expo.dev/faq/'],
    // Browsers
    geminichrome: ['some', '기본 기능에는 요금제 조건이 없어요', GOOGLE + 'gemini/answer/16283624'],
    dia: ['some', '윈도우는 무료, 맥은 새로 쓰면 유료예요', 'https://www.diabrowser.com/pricing'],
    comet: ['some', '브라우저는 무료, 대신 누르기는 확인해요', 'https://www.perplexity.ai/comet'],
    aside: ['some', '무료로 써요. 더 쓰면 유료예요', 'https://aside.com/pricing'],
    ego: ['free', APP_FREE, GIT + 'citrolabs/ego-lite'],
    skydive: ['paid', 'ChatGPT Pro 요금제부터 쓸 수 있어요', 'https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows'],
    opensky: ['free', TOOL_FREE, GIT + 'saadkamal/opensky'],
    freefall: ['free', TOOL_FREE, GIT + 'walidboulanouar/freefall']
  };
  // The same product under another item id.
  var SAME = { cc: 'code', cx: 'codex', codexsub: 'codex', claudechrome: 'chrome', gnote: 'notebook' };

  function of(id) {
    var row = ROWS[SAME[id] || id];
    if (!row) throw new Error('no price row for "' + id + '"');
    return row;
  }

  var api = { of: of, ROWS: ROWS, SAME: SAME, CHECKED: CHECKED };
  root.QuestPrices = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
