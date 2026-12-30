(function (root) {
  const SWING = {
    ready: { label: '構える', say: '構えて', level: 2, u: [0, 0] },
    back: { label: '引く', say: '引いて', level: 2, u: [0, 0.4] },
    turn: { label: '体から回る', say: '回って', level: 3, u: [0.4, 0.6] },
    hit: { label: '前で鳴らす', say: null, level: 5, u: [0.4, 0.6], swish: true },
    through: { label: '振り抜く', say: null, level: 3, u: [0.6, 1] },
    release: { label: '抜く', say: '抜いて', level: 2, u: [1, 2] },
  };
  const swing = (key, seconds) => ({ ...SWING[key], seconds });

  const STAGES = [
    {
      id: 'notice',
      title: '握って、抜く',
      place: '家でもできる',
      needs: 'ラケット',
      goal: '力が入った手と、抜けた手の違いに気づく',
      steps: [
        'ラケットを体の前に立てて持つ。振らない。',
        '「握って」の声で、全力の7割くらいまで握る。',
        '「抜いて」の声で、落とさずに支えられるところまで戻す。',
      ],
      cue: '抜いたあと、ラケットの重みが手に乗るのを待つ',
      question: '抜いたあとに、ラケットの重みを感じられましたか',
      limit: 3,
      view: 'grip',
      reps: 6,
      phases: [
        { label: '握る', say: '握って', level: 7, seconds: 3 },
        { label: '抜く', say: '抜いて', level: 2, seconds: 5 },
      ],
    },
    {
      id: 'pendulum',
      title: '重みで揺らす',
      place: '周りに2メートルの空き',
      needs: 'ラケット',
      goal: 'ラケットの重みに、腕がついていく感じをつかむ',
      steps: [
        '腕を下げ、ラケットの先を地面に向けてぶら下げる。',
        '体を小さく左右に回し、その勢いで前後に揺らす。',
        '腕で振り上げず、揺れが止まりかけたら体で足す。',
      ],
      cue: 'ラケットの先が、振り子のように行って戻る',
      question: '体の回転だけで、ラケットが揺れましたか',
      limit: 4,
      view: 'pendulum',
      reps: 10,
      phases: [
        { label: '後ろへ', say: null, level: 2, seconds: 1.2, tick: true },
        { label: '前へ', say: null, level: 2, seconds: 1.2, tick: true },
      ],
    },
    {
      id: 'turn',
      title: '体から回る',
      place: '周りに3メートルの空き',
      needs: 'ラケット',
      goal: '体が先、ラケットが後という順番を覚える',
      steps: [
        '反対の手をラケットに添えたまま、体ごと横を向く。',
        '「回って」の声で、へそを正面に向ける。ラケットは置いていく。',
        '振り終えたら「抜いて」の声で構えに戻る。',
      ],
      cue: 'へそが先に正面を向き、ラケットが後から来る',
      question: '体が先に回り、ラケットが後から来ましたか',
      limit: 4,
      view: 'swing',
      reps: 10,
      phases: [swing('ready', 1.2), swing('back', 1.5), swing('turn', 0.9), swing('through', 1), swing('release', 2)],
    },
    {
      id: 'swish',
      title: '音を前で鳴らす',
      place: '周りに3メートルの空き',
      needs: 'ラケット',
      goal: '力を入れる場所を、打点のあたりだけに絞る',
      steps: [
        '「引いて」までは、ゆっくり静かに動く。',
        '体の回転から振り、風を切る音を打点の前で鳴らす。',
        '音が後ろで鳴ったら早く力んだ合図。次は静かに始める。',
      ],
      cue: '「ビュッ」という音を、体の前で鳴らす',
      question: '風を切る音が、体の前で鳴りましたか',
      limit: 4,
      view: 'swing',
      reps: 10,
      phases: [swing('ready', 1.2), swing('back', 1.3), swing('hit', 0.45), swing('through', 0.7), swing('release', 2.2)],
    },
    {
      id: 'drop',
      title: '落とした球を打つ',
      place: 'コート',
      needs: 'ラケットと球を10球',
      goal: '球があっても、素振りと同じ順番で振る',
      steps: [
        'サービスラインから、球を1つ落として弾ませる。',
        '全力の半分の速さで、ネットの高い所を通す。',
        '1球ごとに構えへ戻り、息を吐いてから次を落とす。',
      ],
      cue: 'ネットの1メートル上に、山なりの線を描く',
      question: '素振りと同じ感じで、狙った高さを通せましたか',
      limit: 5,
      view: 'timer',
      seconds: 90,
    },
    {
      id: 'mini',
      title: 'ゆっくり続ける',
      place: 'コートか壁',
      needs: '相手、球出し、壁のどれか',
      goal: '来る球に合わせても、早く握り込まない',
      steps: [
        'サービスラインどうしで、ゆっくりつなぐ。',
        '打ち終えたら、反対の手でラケットの首を持って構える。',
        '相手が打つのに合わせて、小さく跳んで体を回し始める。',
      ],
      cue: '球が弾む音を聞いてから、ラケットを前に出す',
      question: '打つたびに、構えで力を抜けましたか',
      limit: 5,
      view: 'timer',
      seconds: 90,
    },
    {
      id: 'rally',
      title: 'ラリーで抜く',
      place: 'コート',
      needs: '相手と球',
      goal: '速さを上げても、打つ合間に力が抜ける',
      steps: [
        'ベースラインから、7割の速さで深く返す。',
        '打つ合間に反対の手へラケットを預ける。',
        '力んだと感じたら、次の1球は高くゆっくり返す。',
      ],
      cue: '相手のコートの深い所へ、高い弧で届ける',
      question: 'ラリーの間も、打つ合間に力を抜けましたか',
      limit: 5,
      view: 'timer',
      seconds: 120,
    },
  ];

  const SPOTS = {
    none: { label: '特にない', tip: 'その調子です。次のセットも同じ速さで続けましょう。' },
    hand: { label: '手・前腕', tip: '構えで反対の手にラケットの重さを預けてから、引き始めましょう。' },
    shoulder: { label: '肩・首', tip: '構える前に肩を一度すくめ、すとんと落としてから始めましょう。' },
    face: { label: 'あご・息', tip: '振り始めから振り終わりまで、細く長く息を吐きましょう。' },
  };
  const SUCCESS = ['ほとんどない', '半分くらい', 'ほとんどできた'];
  const LOOSEST_SAFE_GRIP = 2;

  const stageById = (id) => STAGES.find((stage) => stage.id === id);

  function isGood(set) {
    return set.success === 2 && set.tension >= LOOSEST_SAFE_GRIP && set.tension <= stageById(set.stage).limit;
  }
  const isHard = (set) => set.success === 0 || set.tension >= 7;

  // 直近の2セットだけで決める。戻ってきた段階で昔の成績を数えると、練習せずに通過してしまう。
  function advise(sets) {
    const last = sets.at(-1);
    if (!last) return { move: 'stay', stage: STAGES[0].id };
    const index = STAGES.findIndex((stage) => stage.id === last.stage);
    const recent = sets.slice(-2);
    const pair = recent.length === 2 && recent.every((set) => set.stage === last.stage);
    if (pair && recent.every(isGood)) {
      return index === STAGES.length - 1
        ? { move: 'finish', stage: last.stage }
        : { move: 'next', stage: STAGES[index + 1].id };
    }
    if (pair && recent.every(isHard) && index > 0) return { move: 'back', stage: STAGES[index - 1].id };
    return { move: 'stay', stage: last.stage };
  }

  function feedback(set) {
    if (set.tension < LOOSEST_SAFE_GRIP) {
      return '握りが緩すぎます。ラケットが飛ぶと危ないので、落とさずに支えられる強さまで戻しましょう。';
    }
    if (set.spot === 'none' && !isGood(set)) return '速さを落として、合図を1つだけ思い浮かべながら続けましょう。';
    return SPOTS[set.spot].tip;
  }

  const localDay = (time) => new Date(time).toLocaleDateString('sv-SE');

  function progress(sets, stageId) {
    const own = sets.filter((set) => set.stage === stageId);
    if (own.length === 0) return 'new';
    const passed = sets.some((set, i) => i > 0 && set.stage === stageId && sets[i - 1].stage === stageId && isGood(set) && isGood(sets[i - 1]));
    if (!passed) return 'trying';
    return new Set(own.filter(isGood).map((set) => localDay(set.at))).size >= 2 ? 'kept' : 'passed';
  }

  function duration(stage, slowness = 1) {
    if (stage.view === 'timer') return stage.seconds;
    return stage.reps * stage.phases.reduce((sum, phase) => sum + phase.seconds, 0) * slowness;
  }

  function positionAt(stage, elapsed, slowness = 1) {
    if (elapsed >= duration(stage, slowness)) return { done: true };
    if (stage.view === 'timer') return { done: false, remaining: Math.ceil(stage.seconds - elapsed) };
    const cycle = duration(stage, slowness) / stage.reps;
    const rep = Math.floor(elapsed / cycle);
    let rest = elapsed - rep * cycle;
    let index = 0;
    while (index < stage.phases.length - 1 && rest >= stage.phases[index].seconds * slowness) {
      rest -= stage.phases[index].seconds * slowness;
      index += 1;
    }
    return { done: false, rep: rep + 1, index, phase: stage.phases[index], ratio: rest / (stage.phases[index].seconds * slowness) };
  }

  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => { const t = clamp(x); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;

  // 真上から見た角度。0度がネット方向、時計回りが正。u は 0=構え、0.4=引き終わり、0.6=打点、1=振り終わり、2=構えに戻る。
  const JOINTS = {
    loose: { trunk: [0, 70, -50, 0], arm: [20, 140, -70, 0.028], racket: [-20, 170, -130, 0.068] },
    tense: { trunk: [0, 25, -15, 0], arm: [20, 125, -20, 0], racket: [55, 160, 15, 0] },
  };
  function poseAt(u, style = 'loose') {
    const angle = ([ready, back, end, delay]) => {
      if (u > 1) return mix(end, ready, ease(u - 1));
      if (u <= 0.4) return mix(ready, back, ease(u / 0.4));
      return mix(back, end, ease((u - 0.4 - delay) / 0.4));
    };
    const joints = JOINTS[style];
    return { trunk: angle(joints.trunk), arm: angle(joints.arm), racket: angle(joints.racket) };
  }

  const core = { STAGES, SPOTS, SUCCESS, stageById, isGood, advise, feedback, progress, duration, positionAt, poseAt };
  if (typeof module !== 'undefined') module.exports = core;
  else root.Core = core;
})(globalThis);
