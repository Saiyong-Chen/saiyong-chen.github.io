/* V8.3.30: temporary Bio-only bilingual content. No shared scripts are changed. */
(() => {
  'use strict';
  const hero = document.querySelector('.bio-short-page .bio-hero');
  const copy = hero?.querySelector('.bio-copy');
  const dialog = document.getElementById('full-bio-dialog');
  if (!hero || !copy || !dialog) return;
  const description = copy.querySelector('.bio-description');
  const fullText = dialog.querySelector('.full-bio-text');
  const heading = document.getElementById('bio-name');
  const opener = document.getElementById('open-full-bio');
  const cv = copy.querySelector('.bio-cv-pending');
  const contact = document.getElementById('bio-contact-heading');
  const title = document.getElementById('full-bio-title');
  const close = document.getElementById('close-full-bio');
  const scroller = dialog.querySelector('.full-bio-scroll');
  const rows = [...copy.querySelectorAll('.bio-contact p')];
  const originalTitle = document.title;
  const en = { description: description.innerHTML, full: fullText.innerHTML,
    heading: heading.textContent, opener: opener.textContent, cv: cv.textContent,
    cvTitle: cv.title, contact: contact.textContent, title: title.textContent,
    close: close.getAttribute('aria-label'), scroll: scroller.getAttribute('aria-label'),
    labels: rows.map(row => row.firstChild.nodeValue) };
  const zh = {
  "description": "<p>我叫陈赛勇，目前在瑞士洛桑大学攻读神经科学博士学位，在洛桑大学医院（CHUV）精神病学神经科学中心（CNP）的 Ron Stoop 教授实验室开展研究工作。</p>\n<p>早年目睹神经系统疾病患者饱受疾病困扰，使我逐渐对大脑产生了浓厚的好奇心。这份好奇心促使我先后在兰州大学学习生命科学、在复旦大学学习神经生物学，并探索脑细胞的多样性以及催产素如何调节大脑功能和行为。</p>\n<p>我目前的研究关注社交经验如何塑造我们的记忆与情绪，尤其是陪伴如何减轻恐惧。我也对不同脑区之间如何交流、神经元之间的连接如何随经验而改变，以及仇恨或爱等复杂社会情绪如何产生感兴趣。</p>\n<p>最终，我希望不仅能够理解神经连接如何塑造我们的情绪与行为，还能探索我们是否可以有选择性地改变这些连接，以一种可预测的方式改变大脑的功能。</p>",
  "full": "<p>我叫陈赛勇，目前正于瑞士洛桑大学（University of Lausanne）攻读神经科学博士学位，在洛桑大学医院（CHUV）精神病学神经科学中心（Centre de neurosciences psychiatriques, CNP）的Ron Stoop教授实验室开展研究工作。</p>\n<p>由于早年目睹了一些神经系统疾病患者饱受疾病困拢，包括帕金森病和老年痴呆，我逐渐对大脑产生了强烈的好奇。这个极其精密而复杂的生物系统，如何使人和动物拥有不同于机器的感知、情绪、记忆和行为？这是我最初了解和探索生命科学的动力之一。随后，我进入了兰州大学学习生命科学。2017年，我开始在张胜祥教授实验室实习，由此正式开启了自己的神经科学研究生涯。在他的实验室里，我第一次开始接触神经科学的基本实验方法、开始阅读有关专业教材和学术文献，并逐渐产生了继续从事神经科学研究的浓厚兴趣。在进入复旦大学后，在硕士导师肖雷老师以及兰州大学李婷老师、张胜祥老师的指导和支持下，我完成了自己第一个相对独立的研究课题——大脑皮层神经元的多样性研究。</p>\n<p>硕士期间，我进一步进入神经调质（Neuromodulation）领域，一方面，我试图理解为什么催产素（Oxytocin）这样一种神经肽能够参与调控如此广泛的社会性与非社会性行为；另一方面，我们探索神经肽及其介导的神经调质作用能否对神经退行性疾病产生保护作用，以及这种保护作用背后的神经环路机制。在完整地经历了这两个课题后，我才开始对整个科学研究的形式及其魅力、还有其中的曲折，有了较为深刻的理解。在经历了这一过程中的曲折、不确定性与发现的喜悦之后，我决定继续投身于这个充满未知与活力的学科。</p>\n<h3>神经元的多样性：我们该如何定义一种神经元？</h3>\n<p>在神经科学的发展史上，关于大脑是由相对独立的功能模块组成，还是作为一个高度整合的整体工作的争论由来已久。如今，我们逐渐认识到，大脑既有不同脑区之间的功能分化（Functional Specialization）,也依赖于广泛分布的神经网络进行信息整合（Functional Integration）。然而，当我们试图理解某一种特定大脑功能时，一个基础性的问题便是：我们该如何界定参与调控这一功能的脑区、神经元群体？结构是功能的基础，解析神经元的多样性则是理解大脑组织原则的起点之一。</p>\n<p>催产素是一种具有广泛生理与行为调节功能的神经肽。除了经典的分娩和泌乳功能之外，它还参与亲子依恋、社交识别、攻击行为、情绪调节以及摄食等多种生理和行为过程。然而，同一种神经肽为何能够参与如此多样、甚至在某些情境下截然不同的功能？一种可能的解释在于，产生催产素的神经元本身就具有非富的异质性，不同神经元群体通过各自特异的生理特征、活动模式以及投射网络参与了不同的功能。</p>\n<p>传统上，下丘脑催产素神经元主要被划分为大细胞型（Magnocellular）和小细胞型（Parvocellular）两类。随着单细胞分析技术的发展，我们逐渐认识到，这种经典的二元分类可能不足以充分反映催产素神经系统的复杂性。在硕士期间，我利用全细胞膜片钳记录（Whole-cell Patch-clamp Recording），结合生物胞素（Biocytin）标记和神经元形态学重建，对小鼠下丘脑室旁核（Paraventricular Nucleus of the Hypothalamus, PVN）催产素神经元的电生理与形态学特征进行了系统研究。通过无监督聚类分析，我们发现，依据形态–电生理特征（Morpho-electric Properties），这些催产素神经元可以进一步划分为至少六种亚型。其中，一个特定亚型的放电活动与不同摄食状态显著相关，提示其可能参与摄食行为的调控。与此同时，我们还发现，催产素神经元的部分形态与电生理特征沿着室旁核的头尾轴呈现连续的梯度变化。这种连续性的变化引发了我对神经元分类本身的思考：我们可以依据神经元的形态、电生理特征、分子表达、空间分布或者轴突投射进行分类。然而，不同分类标准所定义的神经元群体并不一定完全重合。对于那些表现出连续变化而非明确类别边界的神经元，我们该如何定义其类别？神经元又究竟可以被划分得多么精细？我们所定义的细胞类型，在多大程度上依赖于所采用的技术手段，以及可以用来回答什么样的科学问题？对于理解某一特定行为或大脑功能，哪一种分类方式更有意义？这些问题在我心中还没有明确答案。不过，我逐渐倾向于认为，对于以行为和环路功能为导向的研究，神经元的输入、输出及其在网络中的连接关系，可能是尤为重要的分类维度。一个神经元不仅由它自身的性质所定义，也由它在整个神经网络中所处的位置以及它与其他神经元之间的关系所定义。这使得我随后的研究兴趣逐淅从神经元本身的多样性，延伸至了神经元之间的连接及其功能意义。</p>\n<h3>从催产素到社交情绪：为什么我对仇恨的神经机制感兴趣？</h3>\n<p>我们经常听到催产素被称为“爱的荷尔蒙”，因为它参与调节亲子依恋、社会联结、信任与合作等多种社会行为。虽然，近些年也有报道发现催产素也可参与调节防御性行为、群体偏好以及社会冲突。催产素对行为的影响具有显著的情境依赖性，并受到个体特征、社会环境的影响，并非一个单纯促进积极社交行为的分子。</p>\n<p>了解的越多，我逐渐产生了另一个科学兴趣：为什么相较于爱、依恋、恐惧和奖赏等研究领域，我们对仇恨这一复杂社会情绪的神经机制仍然知之甚少？仇恨是一种可能长期存在、并具有明确社会对象指向的负性情绪。它可能破坏个体之间的信任与合作，加剧群体之间的对立，并与其他社会、历史及政治因素相互作用，最终演变为更大范围的冲突。如果我们希望理解人类社会中的合作与联结，那么理解合作瓦解、关系破裂以及持续性敌意和报复性行为的心理与神经机制，就同样具有重要意义。</p>\n<p>与仇恨有关的现象中，也有不少另人感兴趣的科学问题：为什么一些负性的社交经历会随时间淡化，而另一些经历却能形成长期存在的敌意？为什么这种负性情绪能够特异性地针对某个个体或群体？是什么使得已形成的仇恨不断强化？新的社交经验是否能够改变，甚至逆转这种长期存在的负面情绪？从神经科学的角度来说，这些不仅涉及情绪本身，还涉及社交认知、记忆的储存与提取、价值判断、动机与决策等领域。因此，当我来到Stoop教授的实验室时，虽然我多次表达想研究复仇行为，并拿出了自己的行为范式设计。然而在与导师讨论后，我意识到，复仇是一种高度复杂的行为现象。如何在严格的动物福利和伦理框架下开展相关研究，都是必须首先考虑的问题。因而我的导师建议我从一个更加经典、成熟且具有明确可测量行为指标的实验范式入手——条件性恐惧（Conditioned Fear），通过研究社交互动如何影响恐惧的表达、强化或消退，恐惧或社交记忆的形成，为理解社交经验如何塑造情绪打下基础，也是为探索更加复杂的社会情绪、寻找共同的环路基础找到一个相对稳妥的切入点。</p>\n<p>社交互动可以产生爱、信任与合作，也可以产生敌意、排斥与冲突。不同的社交经验如何在大脑中形成不同的情绪反应与行为结果，正是我感兴趣的长远科学问题之一。</p>\n<h3>恐惧的社交缓冲作用：为什么陪件能够让我们平和与恐惧减轻？</h3>\n<p>在面临危险或压力时，社交同伴的陪伴往往能够减轻个体的恐惧与焦虑。类似的现象也存在于其他社会性动物中，在神经科学中被称为恐惧的社交缓冲作用（Social Buffering of Fear, SBF）。</p>\n<p>Stoop实验室长期致力于研究催产素介导社交行为与情绪调节机制。实验室早期的研究发现，下丘脑催产素神经元能够通过轴突投射向中央杏仁核（Central Amygdala, CeA）释放催产素，并通过激活局部表达催产素受体的抑制性神经元，调节中央杏仁核的输出活动，从而减弱恐惧行为的表达。中央杏仁核是恐惧相关神经网络的重要输出节点之一。它通过与脑干及其他脑区的连接，协调冻结、防御反应以及相应的自主神经活动。因此，理解催产素如何调节这一环路，为探索恐惧相关疾病的潜在干预机制提供了重要的科学基础。</p>\n<p>然而，实验室随后的研究揭示了一个有趣的现象：催产素受体药理学激活与真实社交互动所产生的行为效果并不完全相同。在缺少社交陪伴的情况下，向中央杏仁核局部给予催产素受体激动剂，可以急性抑制恐惧的表达，但不足以产生自然情况下次日仍存在的恐惧缓冲效果。相比之下，大鼠在社交伙伴的陪伴下重新面对曾经引发恐惧的刺激时，其恐惧反应不仅能及时减弱，而且这种缓冲效果在次日社交伙伴离开的情况下依旧存在。这一现象表明，社交伙伴的存在可能不仅急性抑制了恐惧相关神经环路的活动，还能促使大脑形成新的、与安全相关的记忆表征，进而长期改变个体在未来面对同一刺激时的行为反应。那么这种持久性的变化是如何形成的呢？这些变化是发生在中央杏仁核的内部呢还是发生在调控中央杏仁核活动的上游神经环路中呢？</p>\n<h3>前额叶皮层与杏仁核：社交经验如何重塑恐惧环路？</h3>\n<p>内侧前额叶皮层（Medial Prefrontal Cortex, mPFC）是参与认知、决策、记忆以及情绪调节的重要脑区。它与基底外侧杏仁核（Basolateral Amygdala, BLA）之间存在广泛的双向连接，并与中央杏仁核共同构成调控恐惧学习、恐惧表达及恐惧消退的重要神经网络。</p>\n<p>在啮齿类动物的条件性恐惧研究中，内侧前额叶皮层的两个亚区尤其重要：边缘前皮层（Prelimbic Cortex, PL）和下边缘皮层（Infralimbic Cortex, IL）。经典研究表明，在特定的条件性恐惧范式中，PL 的活动通常与恐惧表达有关，而 IL 的活动则更多地参与恐惧消退记忆的形成与提取。然而其具体作用还取决于神经元类型、投射靶点、行为阶段等。内侧前额叶皮层中存在不少表达催产素受体的神经元，这为社交经验通过神经调质改变前额叶皮层的网络活动，从而在社交陪伴中调节下游杏仁核恐惧活动的表达提供了一种可能。肖雷老师最近的研究也表明催产素作用于边缘前皮层对恐惧有较强的抑制效果。基于已有的证据，我提出了一个假设：社交互动所诱发的催产素信号，可能通过调节内侧前额叶皮层中特定神经元群体的活动，改变前额叶皮层与杏仁核之间的功能连接，并最终影响恐惧记忆的表达。</p>\n<p>具体而言，我们正在探索两条可能具有不同功能的并行投射通路：PL 投射至 BLA 的神经通路，以及 IL 投射至 BLA 的神经通路。我们的假设是，在恐惧社交缓冲过程中，社交互动诱发的催产素信号可能促使这两条通路发生不同方向的突触可塑性变化：削弱部分促进恐惧表达的功能性连接，同时增强部分参与恐惧抑制或安全记忆表达的功能性连接。如果这一假设成立，那么社交经验所改变的可能不仅是某个脑区的瞬时活动水平，而是整个神经环路内部不同信息传递通路之间的相对权重。即大脑可能通过重新分配神经连接的功能权重，改变对同一个外界刺激的解释与反应，使一个原本预示危险的负性刺激逐渐获得了新的安全意义。具体参与其中的神经元类型、催产素受体介导的局环路、投射特异性的突触变化，以及这些变化与行为之间的因果关系，是我目前正在探索的科学问题。</p>\n<h3>双向神经连接：大脑为什么需要如此丰富的反馈环路？</h3>\n<p>在研究内侧前额皮层对杏仁核的调控作用时，我逐渐对另一个科学问题产生了浓厚兴趣：为什么这两个脑区之间存在如此丰富的双向投射？阅读文献了解到，前额叶皮层向杏仁核的投射，可以参与认知过程对情绪与行为的调节；与此同时，杏仁核也向前额叶皮层传递与情绪、环境显著性及行为价值相关的信息，从而影响认知、决策和记忆形成过程。这意味着，认知与情绪之间的关系并非简单的自上而下调控，而是一个持续的、双向的信息交互过程。</p>\n<p>然而，脑区之间存在双向投射，并不必然意味着其中所有神经元都以相同的方式参与这种交流。考虑到内侧前额叶皮层和杏仁核内部复杂的神经元多样性，我们仍需要进一步理解这些双向投射在细胞和突触层面的具体组织方式。例如，接受杏仁核输入的前额叶皮层神经元，是否也是直接向杏仁核投射的神经元？这些双向连接是否形成细胞类型特异性的闭合反馈环路（Closed-loop Circuits）？不同皮层层次、不同亚区以及具有不同投射靶点的神经元，在这些反馈环路中分别承担什么功能？为什么某些信息需要在两个脑区之间反复交换？这种双向交流相较于单向信息传递，能够为神经系统提供怎样的计算优势？以及这些双向连接在特定行为表型中，是否会发生非对称性可塑性变化等等问题都是非常值得我们未来探索的方向。</p>\n<h3>多色光遗传学调控研究：如何测量甚至在将来调节不同神经连接的变化？</h3>\n<p>如果学习、记忆和社交经验能够改变神经环路的连接进而其功能，那么我们该如何在复杂的神经网络中准确地识别并测量这些连接发生了怎样的变化？一个神经元往往同时接收来自多个脑区、多个细胞群体的突触输入。不同来源的输入可能在学习过程中发生不同程度、甚至不同方向的可塑性变化。因此，仅仅观察一个神经元整体兴奋性或突触活动的变化，并不足以告诉我们究竟是哪一条神经通路发生了改变。在目前的研究中，我们正在尝试建立一套双色光遗传学（Dual-color Optogenetics）与电生理记录相结合的实验体系。</p>\n<p>通过在不同来源的投射神经元中表达具有不同光谱敏感性的光敏蛋白，我们希望利用不同波长的光，对汇聚至基底外侧杏仁核的不同神经通路进行相对独立、具有通路选择性的刺激，并通过记录突触后神经元的电流响应，评估不同来源突触输入的功能性传递特征。借助这一体系，我们希望能够比较不同学习条件和社会经历下，两条神经通路的突触传递效能是否发生不同方向的变化。例如，在同一个基底外侧杏仁核神经元上，来自 PL 和 IL 的突触输入是否具有不同的相对权重？条件性恐惧学习、恐惧消退以及恐惧的社会缓冲，是否会以不同的方式重新调整这两种输入之间的平衡？在充分验证光谱选择性、突触传递特征及测量可靠性的基础上，这种研究方法有望帮助我们更加精确地理解特定经验如何重塑神经环路内部的功能性连接。</p>\n<p>我对这一技术体系的兴趣并不仅限于观察和测量突触可塑性。更是希望在将来，进一步探索，能否做到在复杂的神经网络中，以细胞类型和投射通路特异性的方式，选择性地增强、削弱或者重新调整特定的突触连接，并研究这些人为诱导的连接变化如何影响神经网络的信息处理以及个体行为。</p>\n<p>在我上述的研究兴趣中，如果说神经元的多样性和神经环路示踪帮助我们回答神经元如何连接，电生理与光遗传学则帮忙回答这些连接如何工作。那么突触连接的工程化调控或编辑（Synaptic Engineering）则进一步回答一个问题：<strong>当我们有选择性地改变神经连接本身时，能否以一种可预测的方式改变神经环路的功能？</strong>这将逐渐成为我未来希望深入探索的一个长期科学目标。</p>",
  "heading": "自我介绍",
  "opener": "完整版",
  "cv": "个人简历",
  "cvTitle": "简历暂未开放",
  "contact": "联系方式：",
  "title": "陈赛勇",
  "close": "关闭完整版",
  "scroll": "完整版个人介绍正文",
  "labels": [
    "邮箱 - ",
    "领英 - ",
    "微信 - "
  ]
};
  const group = document.createElement('div');
  group.className = 'bio-language-switch';
  group.setAttribute('role','group');
  group.setAttribute('aria-label','Language / 语言');
  const buttons = ['en','zh'].map(lang => {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = lang === 'zh' ? 'zh-CN' : 'en';
    button.textContent = lang === 'zh' ? '中文' : 'EN';
    button.setAttribute('aria-label',lang === 'zh' ? '切换至中文' : 'Switch to English');
    button.addEventListener('click', () => apply(lang,true));
    group.append(button);
    return button;
  });
  hero.append(group);
  let current = 'en';
  function languageFromURL() {
    const value = new URL(location.href).searchParams.get('lang');
    return value && /^zh(?:-|$)/i.test(value) ? 'zh' : 'en';
  }
  function apply(lang,updateURL) {
    const chinese = lang === 'zh';
    const data = chinese ? zh : en;
    if (current !== lang) {
      description.innerHTML = data.description;
      fullText.innerHTML = data.full;
      heading.textContent = data.heading;
      opener.textContent = data.opener;
      cv.textContent = data.cv;
      cv.title = data.cvTitle;
      contact.textContent = data.contact;
      title.textContent = data.title;
      close.setAttribute('aria-label',data.close);
      scroller.setAttribute('aria-label',data.scroll);
      rows.forEach((row,i) => { row.firstChild.nodeValue = data.labels[i]; });
      scroller.scrollTop = 0;
    }
    current = lang;
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.body.classList.toggle('bio-language-zh',chinese);
    document.title = chinese ? '个人介绍 | 陈赛勇' : originalTitle;
    document.querySelectorAll('.bio-navigation, .site-footer, .bio-motion').forEach(el => { el.lang = 'en'; });
    buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(lang === (i ? 'zh' : 'en'))));
    if (updateURL) {
      const url = new URL(location.href);
      if (chinese) url.searchParams.set('lang','zh'); else url.searchParams.delete('lang');
      try { history.replaceState(history.state,'',url); } catch (_) { /* Local file preview still switches content. */ }
    }
  }
  window.addEventListener('popstate',() => apply(languageFromURL(),false));
  apply(languageFromURL(),false);
})();
