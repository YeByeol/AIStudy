/* One price line per product, read by the shops of part 3. (Part 1 has its own table: tools-data.js.) Checked against official pages on 2026-12-22.
   Each row: [tag, line on screen, official page]. Tags: free, some (free up to a limit), paid.
   Details and quotes: docs/brainstorm/2026-12-22-price-check.md. When a price changes, edit only this file. */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var CHECKED = '2026-12-22';

  var HELP = 'https://support.claude.com/en/articles/', GOOGLE = 'https://support.google.com/', GIT = 'https://github.com/';
  var SKILLS = HELP + '12512180-use-skills-in-claude', GPT = 'https://chatgpt.com/pricing/';
  var LIMIT = '무료에서도 돼요. 한도가 있어요', AI_EXTRA = '무료로 써요. AI 요금은 따로예요', APP_FREE = '앱은 무료, AI 사용료는 따로예요', TOOL_FREE = '프로그램은 무료, AI 사용료는 따로예요';
  var DOC = ['some', '코드 실행을 켜면 무료에서도 돼요', HELP + '12111783-create-and-edit-files-with-claude'];
  var EXAMPLE = ['some', 'Claude 무료에서도 켤 수 있어요', SKILLS];

  var ROWS = {
    // Apps, skills and connections
    notebook: ['some', '무료예요. 자료 수와 양에 한도가 있어요', GOOGLE + 'gemininotebook/answer/16213268'],
    claudedoc: DOC,
    cdesign: EXAMPLE,
    front: ['some', 'Claude 무료에서도 넣을 수 있어요', 'https://claude.com/docs/plugins/overview.md'],
    chrome: ['paid', '유료에서만 쓸 수 있어요', HELP + '12012173-get-started-with-claude-in-chrome'],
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
  var SAME = { claudechrome: 'chrome', gnote: 'notebook' };

  function of(id) {
    var row = ROWS[SAME[id] || id];
    if (!row) throw new Error('no price row for "' + id + '"');
    return row;
  }

  var api = { of: of, ROWS: ROWS, SAME: SAME, CHECKED: CHECKED };
  root.QuestPrices = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
