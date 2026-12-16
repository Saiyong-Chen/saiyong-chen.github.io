'use strict';
(() => {
  const publications = [
    {
      year: 2026,
      authors: ['Ma M', 'Chen S', 'Jiao X', 'Xiao L'],
      title: 'Single-Cell Morpho-Electric Dataset of Mouse PVN Oxytocin Neurons Across Sex, Anatomical Axis, and Feeding States',
      journal: 'Neuroscience Bulletin', details: 'published online 9 December 2026',
      doi: '10.1007/s12264-026-01758-4', contribution: 'Co-first author',
      datasetUrl: 'https://www.scidb.cn/en/detail?dataSetId=acb3efb296b94002983ad1c9aa0fb85f'
    },
    {
      year: 2024,
      authors: ['Wang Y', 'Xu H', 'Chen S', 'Chen J', 'Zheng Q', 'Ma Y', 'Zhao X', 'Shi Y', 'Xiao L'],
      title: "Oxytocin Protects Nigrostriatal Dopamine Signal via Activating GABAergic Circuit in the MPTP-Induced Parkinson's Disease Model",
      journal: 'Advanced Science', details: '11, 2310244',
      doi: '10.1002/advs.202310244', contribution: 'Co-first author'
    },
    {
      year: 2022,
      authors: ['Chen S', 'Xu H', 'Dong S', 'Xiao L'],
      title: 'Morpho-Electric Properties and Diversity of Oxytocin Neurons in Paraventricular Nucleus of Hypothalamus in Female and Male Mice',
      journal: 'The Journal of Neuroscience', details: '42(14), 2885–2904',
      doi: '10.1523/JNEUROSCI.2494-21.2022', contribution: 'First author · Cover story'
    },
    {
      year: 2021,
      authors: ['Zhang Y', 'Cai Z', 'Hu G', 'Hu S', 'Wang Y', 'Li N', 'Chen S', 'Liu Q', 'Zeng L', 'Tang T', 'Zhang Y', 'Xiao L', 'Gu Y', 'Xie Y'],
      title: 'Transcription factor 4 controls positioning of cortical projection neurons through regulation of cell adhesion',
      journal: 'Molecular Psychiatry', details: '26(11), 6562–6577',
      doi: '10.1038/s41380-021-01119-9', contribution: ''
    }
  ];
  const list = document.getElementById('publication-list');
  if (!list) return;
  let year, group;
  for (const paper of [...publications].sort((a,b) => b.year-a.year)) {
    if (year !== paper.year) {
      year = paper.year;
      group = document.createElement('section');
      group.className = 'publication-year-group';
      const heading = document.createElement('h2');
      heading.className = 'publication-year';
      heading.textContent = year;
      group.append(heading);
      list.append(group);
    }
    const article = document.createElement('article');
    article.className = 'publication-entry';
    const link = document.createElement('a');
    link.className = 'publication-citation';
    link.href = 'https://doi.org/' + paper.doi;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    paper.authors.forEach((author, i) => {
      if (i) link.append(', ');
      if (author === 'Chen S') {
        const name = document.createElement('strong');
        name.className = 'publication-self';
        name.textContent = author;
        link.append(name);
      } else link.append(author);
    });
    link.append('. ');
    const title = document.createElement('span');
    title.className = 'publication-title';
    title.textContent = paper.title;
    link.append(title, '. ');
    const journal = document.createElement('em');
    journal.textContent = paper.journal;
    link.append(journal, ', ' + paper.details + '.');
    article.append(link);
    if (paper.contribution) {
      const contribution = document.createElement('div');
      contribution.className = 'publication-contribution';
      contribution.textContent = paper.contribution;
      if (paper.datasetUrl) {
        const dataset = document.createElement('a');
        dataset.href = paper.datasetUrl;
        dataset.target = '_blank';
        dataset.rel = 'noopener noreferrer';
        dataset.textContent = 'Open dataset';
        contribution.append(' · ', dataset);
      }
      article.append(contribution);
    }
    group.append(article);
  }
})();
