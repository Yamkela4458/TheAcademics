// ============================================================================
// 1. DOMAIN TYPES & INTERFACES
// ============================================================================

type SourceType =
  | 'Peer-Reviewed Journal'
  | 'ERIC Document'
  | 'Conference Proceeding'
  | 'Thesis / Dissertation';

type Discipline =
  | 'Education & Pedagogy'
  | 'Computer Science & AI'
  | 'Economics & Development'
  | 'Public Health & Medicine'
  | 'Environmental Science';

type SortOption = 'relevance' | 'citations' | 'newest';
type CitationFormat = 'APA' | 'HARVARD' | 'BIBTEX';

interface Author {
  firstName: string;
  lastName: string;
  institution: string;
}

interface AcademicRecord {
  accessionId: string; // e.g., EJ1420911 or ED648210
  title: string;
  authors: Author[];
  year: number;
  journalOrSource: string;
  volumeIssue?: string;
  pages?: string;
  doi: string;
  discipline: Discipline;
  sourceType: SourceType;
  peerReviewed: boolean;
  fullTextAvailable: boolean;
  fullTextUrl: string;
  citedBy: number;
  abstract: string;
  descriptors: string[]; // ERIC-style controlled vocabulary
}

interface SearchFilters {
  query: string;
  discipline: Discipline | 'ALL';
  sourceType: SourceType | 'ALL';
  sinceYear: number;
  peerReviewedOnly: boolean;
  fullTextOnly: boolean;
  sortBy: SortOption;
  savedOnly: boolean;
}

interface ScoredRecord {
  record: AcademicRecord;
  score: number;
}

// ============================================================================
// 2. CURATED ACADEMIC DATASET (ERIC / GOOGLE SCHOLAR SIMULATION)
// ============================================================================

const ACADEMIC_DATABASE: readonly AcademicRecord[] = [
  {
    accessionId: 'EJ1428910',
    title: 'Algorithmic Scaffolding and Postgraduate Literature Synthesis in Sub-Saharan Universities',
    authors: [
      { firstName: 'Yamkela', lastName: 'Lusithi', institution: 'University of Cape Town' },
      { firstName: 'Thabo', lastName: 'Mokoena', institution: 'University of the Witwatersrand' }
    ],
    year: 2025,
    journalOrSource: 'African Journal of Higher Education & Research Methods',
    volumeIssue: '19(2)',
    pages: '114-138',
    doi: '10.1080/ajherm.2025.1428910',
    discipline: 'Education & Pedagogy',
    sourceType: 'Peer-Reviewed Journal',
    peerReviewed: true,
    fullTextAvailable: true,
    fullTextUrl: 'https://eric.ed.gov/',
    citedBy: 47,
    abstract:
      'This mixed-methods study investigates how structured digital research repositories reduce cognitive overload during postgraduate systematic literature reviews. Across 420 master’s and doctoral candidates, guided metadata filtering improved source verification accuracy by 38%.',
    descriptors: ['Higher Education', 'Literature Reviews', 'Information Retrieval', 'Postgraduate Students', 'South Africa']
  },
  {
    accessionId: 'ED651042',
    title: 'Open-Access Repositories and Equity in Academic Publishing: A Longitudinal ERIC & DOAJ Audit',
    authors: [
      { firstName: 'Naledi', lastName: 'Khumalo', institution: 'Stellenbosch University' },
      { firstName: 'Elena', lastName: 'Rostova', institution: 'Harvard Graduate School of Education' }
    ],
    year: 2024,
    journalOrSource: 'ERIC Clearinghouse on Assessment and Evaluation',
    pages: '1-64',
    doi: '10.3102/eric.ed651042',
    discipline: 'Education & Pedagogy',
    sourceType: 'ERIC Document',
    peerReviewed: true,
    fullTextAvailable: true,
    fullTextUrl: 'https://www.doaj.org',
    citedBy: 132,
    abstract:
      'Examines barrier-free scholarly indexing across 14,000 open-access education journals between 2018 and 2024. Findings demonstrate that diamond open-access journals achieve comparable citation half-lives to subscription-based equivalents when indexed with standardized descriptors.',
    descriptors: ['Open Access', 'Scholarly Communication', 'Citation Analysis', 'Educational Equity', 'Databases']
  },
  {
    accessionId: 'EJ1419022',
    title: 'Retrieval-Augmented Generation for Verifiable Scientific Citation Extraction',
    authors: [
      { firstName: 'Arjun', lastName: 'Patel', institution: 'MIT CSAIL' },
      { firstName: 'Sipho', lastName: 'Ndlovu', institution: 'University of Pretoria' }
    ],
    year: 2026,
    journalOrSource: 'Transactions on Computational Linguistics & Information Systems',
    volumeIssue: '14(1)',
    pages: '22-49',
    doi: '10.1145/tclis.2026.9012',
    discipline: 'Computer Science & AI',
    sourceType: 'Peer-Reviewed Journal',
    peerReviewed: true,
    fullTextAvailable: true,
    fullTextUrl: 'https://scholar.google.com/',
    citedBy: 89,
    abstract:
      'Hallucinated citations undermine trust in automated academic assistants. We introduce a deterministic provenance-graph verifier that binds generated claims directly to DOI-anchored spans, reducing unsupported attribution errors to below 0.8%.',
    descriptors: ['Artificial Intelligence', 'Citation Indexing', 'Natural Language Processing', 'Information Verification']
  },
  {
    accessionId: 'CP990314',
    title: 'Macroeconomic Spillovers of Public Tertiary Funding in Emerging Economies',
    authors: [
      { firstName: 'Lerato', lastName: 'Molefe', institution: 'University of Johannesburg' },
      { firstName: 'David', lastName: 'Krugman', institution: 'London School of Economics' }
    ],
    year: 2023,
    journalOrSource: 'Proceedings of the Annual Development Economics Symposium',
    pages: '201-219',
    doi: '10.2139/ssrn.4491023',
    discipline: 'Economics & Development',
    sourceType: 'Conference Proceeding',
    peerReviewed: false,
    fullTextAvailable: true,
    fullTextUrl: 'https://datatopics.worldbank.org/education/',
    citedBy: 64,
    abstract:
      'Using panel data from 34 middle-income countries (2000–2022), this paper estimates the fiscal multiplier of targeted postgraduate STEM and education stipends on domestic patent filings and labor productivity.',
    descriptors: ['Economics of Education', 'Developing Nations', 'Public Policy', 'Human Capital', 'Statistical Analysis']
  },
  {
    accessionId: 'TD882105',
    title: 'Climate Resilience and Water-Energy Nexus Modeling in Southern African Basins',
    authors: [
      { firstName: 'Amahle', lastName: 'Zungu', institution: 'University of KwaZulu-Natal' }
    ],
    year: 2025,
    journalOrSource: 'Doctoral Dissertation, School of Agricultural, Earth & Environmental Sciences',
    pages: '1-284',
    doi: '10.13140/rg.2.2.88210.5',
    discipline: 'Environmental Science',
    sourceType: 'Thesis / Dissertation',
    peerReviewed: false,
    fullTextAvailable: false,
    fullTextUrl: 'https://www.statssa.gov.za/',
    citedBy: 19,
    abstract:
      'Integrates high-resolution hydrological telemetry with regional socio-economic census datasets to project municipal water security under RCP 4.5 and RCP 8.5 warming scenarios through 2050.',
    descriptors: ['Climate Change', 'Water Resources', 'Sustainability', 'Environmental Policy', 'South Africa']
  },
  {
    accessionId: 'EJ1398451',
    title: 'Epidemiological Surveillance Using Federated Electronic Health Records',
    authors: [
      { firstName: 'Mei-Ling', lastName: 'Chen', institution: 'Johns Hopkins Bloomberg School of Public Health' },
      { firstName: 'Kabelo', lastName: 'Sebego', institution: 'Sefako Makgatho Health Sciences University' }
    ],
    year: 2022,
    journalOrSource: 'Journal of Global Public Health Informatics',
    volumeIssue: '11(4)',
    pages: '405-421',
    doi: '10.1093/jgphi/2022.1398451',
    discipline: 'Public Health & Medicine',
    sourceType: 'Peer-Reviewed Journal',
    peerReviewed: true,
    fullTextAvailable: true,
    fullTextUrl: 'https://data.un.org/',
    citedBy: 215,
    abstract:
      'Demonstrates privacy-preserving differential privacy protocols enabling cross-border infectious disease trend detection without centralizing sensitive patient-level clinical records.',
    descriptors: ['Public Health', 'Epidemiology', 'Data Privacy', 'Health Informatics', 'Statistical Modeling']
  },
  {
    accessionId: 'EJ1431109',
    title: 'Boolean Query Formulation Literacy Among First-Year Undergraduate Researchers',
    authors: [
      { firstName: 'Sarah', lastName: 'Jenkins', institution: 'University of Oxford' },
      { firstName: 'Yamkela', lastName: 'Lusithi', institution: 'University of Cape Town' }
    ],
    year: 2026,
    journalOrSource: 'Journal of Academic Librarianship & Information Literacy',
    volumeIssue: '52(1)',
    pages: '77-94',
    doi: '10.1016/j.acalib.2026.1431109',
    discipline: 'Education & Pedagogy',
    sourceType: 'Peer-Reviewed Journal',
    peerReviewed: true,
    fullTextAvailable: true,
    fullTextUrl: 'https://eric.ed.gov/',
    citedBy: 31,
    abstract:
      'Evaluates the impact of interactive query-builder interfaces on student search precision. Students using structured AND/OR/NOT operator hints retrieved 2.4x more peer-reviewed articles than those relying solely on natural-language keyword strings.',
    descriptors: ['Information Literacy', 'Search Strategies', 'Academic Libraries', 'Undergraduate Students', 'Databases']
  },
  {
    accessionId: 'ED649880',
    title: 'Low-Resource Neural Machine Translation for Indigenous African Academic Terminology',
    authors: [
      { firstName: 'Bongani', lastName: 'Dlamini', institution: 'Rhodes University' },
      { firstName: 'Fatima', lastName: 'Al-Mansoor', institution: 'University of Edinburgh' }
    ],
    year: 2024,
    journalOrSource: 'ERIC Multilingual STEM Education Series',
    pages: '1-48',
    doi: '10.3102/eric.ed649880',
    discipline: 'Computer Science & AI',
    sourceType: 'ERIC Document',
    peerReviewed: true,
    fullTextAvailable: true,
    fullTextUrl: 'https://www.jstor.org',
    citedBy: 74,
    abstract:
      'Presents an aligned isiXhosa, isiZulu, and Sesotho scientific glossary corpus paired with transformer fine-tuning techniques to expand mother-tongue comprehension in undergraduate calculus and statistics.',
    descriptors: ['Computational Linguistics', 'Multilingual Education', 'STEM Education', 'Machine Translation', 'South Africa']
  }
];

// ============================================================================
// 3. SEARCH, BOOLEAN PARSER & CITATION ENGINE
// ============================================================================

class ResearchDatabaseEngine {
  private readonly records: readonly AcademicRecord[];
  private savedIds: Set<string>;
  private readonly STORAGE_KEY = 'the_academic_saved_records_v1';

  constructor(records: readonly AcademicRecord[]) {
    this.records = records;
    this.savedIds = this.loadSavedIds();
  }

  private loadSavedIds(): Set<string> {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return new Set<string>();
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  }

  private persistSavedIds(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify([...this.savedIds]));
  }

  public toggleSaved(accessionId: string): boolean {
    if (this.savedIds.has(accessionId)) {
      this.savedIds.delete(accessionId);
    } else {
      this.savedIds.add(accessionId);
    }
    this.persistSavedIds();
    return this.savedIds.has(accessionId);
  }

  public isSaved(accessionId: string): boolean {
    return this.savedIds.has(accessionId);
  }

  public getSavedCount(): number {
    return this.savedIds.size;
  }

  public getRecordById(accessionId: string): AcademicRecord | undefined {
    return this.records.find((r) => r.accessionId === accessionId);
  }

  public getTopDescriptors(limit = 10): string[] {
    const counts = new Map<string, number>();
    for (const rec of this.records) {
      for (const desc of rec.descriptors) {
        counts.set(desc, (counts.get(desc) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([desc]) => desc);
  }

  /**
   * Evaluates boolean-style queries (AND, OR, NOT, author:Name, year:YYYY, "exact phrase")
   * and returns relevance-scored matches.
   */
  public search(filters: SearchFilters): ScoredRecord[] {
    const rawQuery = filters.query.trim();
    const results: ScoredRecord[] = [];

    for (const record of this.records) {
      if (filters.savedOnly && !this.savedIds.has(record.accessionId)) continue;
      if (filters.discipline !== 'ALL' && record.discipline !== filters.discipline) continue;
      if (filters.sourceType !== 'ALL' && record.sourceType !== filters.sourceType) continue;
      if (filters.sinceYear > 0 && record.year < filters.sinceYear) continue;
      if (filters.peerReviewedOnly && !record.peerReviewed) continue;
      if (filters.fullTextOnly && !record.fullTextAvailable) continue;

      const score = this.computeRelevanceScore(record, rawQuery);
      if (rawQuery.length > 0 && score <= 0) continue;

      results.push({ record, score });
    }

    return results.sort((a, b) => {
      if (filters.sortBy === 'citations') return b.record.citedBy - a.record.citedBy;
      if (filters.sortBy === 'newest') return b.record.year - a.record.year;
      // Default: relevance + citation authority tie-breaker
      if (b.score !== a.score) return b.score - a.score;
      return b.record.citedBy - a.record.citedBy;
    });
  }

  private computeRelevanceScore(record: AcademicRecord, rawQuery: string): number {
    if (!rawQuery) return 1;

    const authorBlob = record.authors
      .map((a) => `${a.firstName} ${a.lastName} ${a.institution}`)
      .join(' ')
      .toLowerCase();
    const titleLower = record.title.toLowerCase();
    const abstractLower = record.abstract.toLowerCase();
    const descriptorLower = record.descriptors.join(' ').toLowerCase();
    const fullBlob = `${titleLower} ${authorBlob} ${abstractLower} ${descriptorLower} ${record.accessionId.toLowerCase()} ${record.doi.toLowerCase()}`;

    // Handle OR branches: split on " OR "
    const orBranches = rawQuery.split(/\s+OR\s+/i);
    let maxBranchScore = 0;

    for (const branch of orBranches) {
      let branchScore = 0;
      let branchValid = true;

      // Tokenize keeping quoted phrases intact
      const tokens = branch.match(/"[^"]+"|\S+/g) ?? [];

      for (const token of tokens) {
        if (/^AND$/i.test(token)) continue;

        // Negation: -term or NOT:term
        if (token.startsWith('-') && token.length > 1) {
          const excluded = token.slice(1).replace(/"/g, '').toLowerCase();
          if (fullBlob.includes(excluded)) {
            branchValid = false;
            break;
          }
          continue;
        }

        // Fielded: author:Name
        if (token.toLowerCase().startsWith('author:')) {
          const targetAuthor = token.slice(7).replace(/"/g, '').toLowerCase();
          if (!authorBlob.includes(targetAuthor)) {
            branchValid = false;
            break;
          }
          branchScore += 15;
          continue;
        }

        // Fielded: year:2025
        if (token.toLowerCase().startsWith('year:')) {
          const targetYear = Number(token.slice(5));
          if (record.year !== targetYear) {
            branchValid = false;
            break;
          }
          branchScore += 10;
          continue;
        }

        const term = token.replace(/"/g, '').toLowerCase();
        if (!fullBlob.includes(term)) {
          branchValid = false;
          break;
        }

        if (titleLower.includes(term)) branchScore += 12;
        if (descriptorLower.includes(term)) branchScore += 8;
        if (authorBlob.includes(term)) branchScore += 6;
        if (abstractLower.includes(term)) branchScore += 4;
      }

      if (branchValid && branchScore > maxBranchScore) {
        maxBranchScore = branchScore;
      }
    }

    return maxBranchScore;
  }

  public formatCitation(record: AcademicRecord, format: CitationFormat): string {
    const authorsAPA = record.authors
      .map((a) => `${a.lastName}, ${a.firstName.charAt(0)}.`)
      .join(', & ');
    const authorsHarvard = record.authors
      .map((a) => `${a.lastName}, ${a.firstName.charAt(0)}.`)
      .join(' and ');

    switch (format) {
      case 'APA':
        return `${authorsAPA} (${record.year}). ${record.title}. ${record.journalOrSource}${
          record.volumeIssue ? `, ${record.volumeIssue}` : ''
        }${record.pages ? `, ${record.pages}` : ''}. https://doi.org/${record.doi}`;

      case 'HARVARD':
        return `${authorsHarvard}, ${record.year}. '${record.title}', ${record.journalOrSource}${
          record.volumeIssue ? `, vol. ${record.volumeIssue}` : ''
        }${record.pages ? `, pp. ${record.pages}` : ''}. Available at: https://doi.org/${record.doi}`;

      case 'BIBTEX': {
        const firstAuthor = record.authors[0]?.lastName.toLowerCase() ?? 'author';
        const key = `${firstAuthor}${record.year}${record.accessionId.toLowerCase()}`;
        const bibAuthors = record.authors.map((a) => `${a.lastName}, ${a.firstName}`).join(' and ');
        return `@article{${key},
  author  = {${bibAuthors}},
  title   = {${record.title}},
  journal = {${record.journalOrSource}},
  year    = {${record.year}},${record.volumeIssue ? `\n  volume  = {${record.volumeIssue}},` : ''}${
          record.pages ? `\n  pages   = {${record.pages}},` : ''
        }
  doi     = {${record.doi}},
  note    = {Accession: ${record.accessionId}}
}`;
      }
    }
  }
}

// ============================================================================
// 4. UI CONTROLLER & EXISTING PAGE BEHAVIORS
// ============================================================================

class AcademicAppController {
  private readonly engine = new ResearchDatabaseEngine(ACADEMIC_DATABASE);
  private currentPage = 1;
  private readonly pageSize = 4;
  private activeModalRecord: AcademicRecord | null = null;
  private activeCitationFormat: CitationFormat = 'APA';

  private state: SearchFilters = {
    query: '',
    discipline: 'ALL',
    sourceType: 'ALL',
    sinceYear: 0,
    peerReviewedOnly: false,
    fullTextOnly: false,
    sortBy: 'relevance',
    savedOnly: false
  };

  public init(): void {
    this.initLegacyPageEffects();
    this.renderDescriptorPills();
    this.bindDatabaseEvents();
    this.updateSavedBadge();
    this.render();
  }

  /**
   * Preserves all original script.js behaviors cleanly in TypeScript
   */
  private initLegacyPageEffects(): void {
    // Smooth scrolling for navigation links
    document.querySelectorAll<HTMLAnchorElement>('nav a, .hero-actions a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e: MouseEvent) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector<HTMLElement>(href);
          target?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Fuzzy text data-text attribute
    const fuzzy = document.querySelector<HTMLElement>('.fuzzy-text');
    if (fuzzy && fuzzy.textContent) {
      fuzzy.setAttribute('data-text', fuzzy.textContent);
    }

    // Scroll-to-top button
    const scrollBtn = document.createElement('button');
    scrollBtn.innerText = '⬆ Top';
    scrollBtn.id = 'scrollToTop';
    scrollBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 10px 15px;
      border: none;
      background: gray;
      color: white;
      border-radius: 8px;
      cursor: pointer;
      display: none;
      z-index: 1000;
    `;
    document.body.appendChild(scrollBtn);

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Combined scroll handler for Scroll Button & Header hide/reveal
    let lastScrollY = window.scrollY;
    const header = document.querySelector<HTMLElement>('header');

    window.addEventListener('scroll', () => {
      scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';

      if (header) {
        header.style.top = window.scrollY > lastScrollY ? '-100px' : '0';
      }
      lastScrollY = window.scrollY;
    });

    // First-visit welcome message
    if (!localStorage.getItem('visited')) {
      alert('Welcome to The Academic! Explore your research journey.');
      localStorage.setItem('visited', 'true');
    }

    // Staggered animation delays for About & Contact lines
    document.querySelectorAll<HTMLElement>('.about-line, .contact-line').forEach((el, i) => {
      el.style.animationDelay = `${0.4 + i * 0.3}s`;
    });
  }

  private bindDatabaseEvents(): void {
    const form = document.getElementById('dbSearchForm') as HTMLFormElement | null;
    const queryInput = document.getElementById('dbQueryInput') as HTMLInputElement | null;
    const resetBtn = document.getElementById('dbResetBtn') as HTMLButtonElement | null;
    const toggleSavedBtn = document.getElementById('toggleSavedBtn') as HTMLButtonElement | null;

    const disciplineSelect = document.getElementById('facetDiscipline') as HTMLSelectElement | null;
    const typeSelect = document.getElementById('facetType') as HTMLSelectElement | null;
    const yearSelect = document.getElementById('facetYear') as HTMLSelectElement | null;
    const sortSelect = document.getElementById('facetSort') as HTMLSelectElement | null;
    const peerCheck = document.getElementById('facetPeerReviewed') as HTMLInputElement | null;
    const fullTextCheck = document.getElementById('facetFullText') as HTMLInputElement | null;

    form?.addEventListener('submit', (e: SubmitEvent) => {
      e.preventDefault();
      this.state.query = queryInput?.value ?? '';
      this.currentPage = 1;
      this.render();
    });

    // Live search debounced
    let debounceTimer: number | undefined;
    queryInput?.addEventListener('input', () => {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        this.state.query = queryInput.value;
        this.currentPage = 1;
        this.render();
      }, 220);
    });

    resetBtn?.addEventListener('click', () => {
      this.state = {
        query: '',
        discipline: 'ALL',
        sourceType: 'ALL',
        sinceYear: 0,
        peerReviewedOnly: false,
        fullTextOnly: false,
        sortBy: 'relevance',
        savedOnly: false
      };
      if (queryInput) queryInput.value = '';
      if (disciplineSelect) disciplineSelect.value = 'ALL';
      if (typeSelect) typeSelect.value = 'ALL';
      if (yearSelect) yearSelect.value = '0';
      if (sortSelect) sortSelect.value = 'relevance';
      if (peerCheck) peerCheck.checked = false;
      if (fullTextCheck) fullTextCheck.checked = false;
      toggleSavedBtn?.classList.remove('active');
      this.currentPage = 1;
      this.render();
    });

    toggleSavedBtn?.addEventListener('click', () => {
      this.state.savedOnly = !this.state.savedOnly;
      toggleSavedBtn.classList.toggle('active', this.state.savedOnly);
      this.currentPage = 1;
      this.render();
    });

    disciplineSelect?.addEventListener('change', () => {
      this.state.discipline = disciplineSelect.value as Discipline | 'ALL';
      this.currentPage = 1;
      this.render();
    });

    typeSelect?.addEventListener('change', () => {
      this.state.sourceType = typeSelect.value as SourceType | 'ALL';
      this.currentPage = 1;
      this.render();
    });

    yearSelect?.addEventListener('change', () => {
      this.state.sinceYear = Number(yearSelect.value);
      this.currentPage = 1;
      this.render();
    });

    sortSelect?.addEventListener('change', () => {
      this.state.sortBy = sortSelect.value as SortOption;
      this.currentPage = 1;
      this.render();
    });

    peerCheck?.addEventListener('change', () => {
      this.state.peerReviewedOnly = peerCheck.checked;
      this.currentPage = 1;
      this.render();
    });

    fullTextCheck?.addEventListener('change', () => {
      this.state.fullTextOnly = fullTextCheck.checked;
      this.currentPage = 1;
      this.render();
    });

    // Modal controls
    const modal = document.getElementById('citationModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const copyBtn = document.getElementById('copyCitationBtn');

    closeBtn?.addEventListener('click', () => this.closeCitationModal());
    modal?.addEventListener('click', (e: MouseEvent) => {
      if (e.target === modal) this.closeCitationModal();
    });

    document.querySelectorAll<HTMLButtonElement>('.cite-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.cite-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.activeCitationFormat = (tab.dataset.format as CitationFormat) ?? 'APA';
        this.updateModalCitationText();
      });
    });

    copyBtn?.addEventListener('click', async () => {
      const output = document.getElementById('citationOutput')?.textContent ?? '';
      if (!output) return;
      await navigator.clipboard.writeText(output);
      if (copyBtn) {
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1500);
      }
    });
  }

  private renderDescriptorPills(): void {
    const bar = document.getElementById('descriptorBar');
    if (!bar) return;

    const topDescriptors = this.engine.getTopDescriptors(8);
    bar.innerHTML = '';

    topDescriptors.forEach((desc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'descriptor-pill';
      btn.textContent = `+ ${desc}`;
      btn.addEventListener('click', () => {
        const input = document.getElementById('dbQueryInput') as HTMLInputElement | null;
        this.state.query = `"${desc}"`;
        if (input) input.value = this.state.query;
        this.currentPage = 1;
        this.render();
      });
      bar.appendChild(btn);
    });
  }

  private highlightMatches(text: string, query: string): string {
    const cleanTerms = query
      .replace(/\b(AND|OR)\b/gi, ' ')
      .replace(/author:\S+|year:\S+|-\S+/gi, ' ')
      .replace(/"/g, '')
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 2);

    if (cleanTerms.length === 0) return this.escapeHtml(text);

    const escaped = this.escapeHtml(text);
    const pattern = new RegExp(`(${cleanTerms.map((t) => this.escapeRegex(t)).join('|')})`, 'gi');
    return escaped.replace(pattern, '<mark>$1</mark>');
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  private escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private updateSavedBadge(): void {
    const badge = document.getElementById('savedCount');
    if (badge) badge.textContent = String(this.engine.getSavedCount());
  }

  private render(): void {
    const listEl = document.getElementById('dbResultsList');
    const statsEl = document.getElementById('dbResultStats');
    const noteEl = document.getElementById('dbActiveFilterNote');
    if (!listEl || !statsEl) return;

    const startTime = performance.now();
    const matches = this.engine.search(this.state);
    const elapsedMs = Math.max(1, Math.round(performance.now() - startTime));

    const total = matches.length;
    const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
    if (this.currentPage > totalPages) this.currentPage = totalPages;

    const startIdx = (this.currentPage - 1) * this.pageSize;
    const pageSlice = matches.slice(startIdx, startIdx + this.pageSize);

    statsEl.textContent = `Showing ${total === 0 ? 0 : startIdx + 1}–${Math.min(
      startIdx + this.pageSize,
      total
    )} of ${total} indexed records (${elapsedMs} ms)`;

    if (noteEl) {
      noteEl.textContent = this.state.savedOnly ? 'Viewing Saved Library' : `Sorted by: ${this.state.sortBy}`;
    }

    if (pageSlice.length === 0) {
      listEl.innerHTML = `<div class="record-card"><p>No matching scholarly records found. Try broadening your Boolean operators or resetting filters.</p></div>`;
      this.renderPagination(0);
      return;
    }

    listEl.innerHTML = pageSlice
      .map(({ record }) => {
        const saved = this.engine.isSaved(record.accessionId);
        const authorsHtml = record.authors
          .map((a) => `${this.escapeHtml(a.firstName)} ${this.escapeHtml(a.lastName)} (${this.escapeHtml(a.institution)})`)
          .join('; ');

        const tagsHtml = record.descriptors
          .map((d) => `<span class="record-tag" data-desc="${this.escapeHtml(d)}">#${this.escapeHtml(d)}</span>`)
          .join('');

        return `
          <article class="record-card" data-id="${record.accessionId}">
            <div class="record-meta-top">
              <span class="eric-id">${record.accessionId}</span>
              <span>${this.escapeHtml(record.sourceType)}</span>
              ${record.peerReviewed ? '<span class="peer-badge">✓ Peer Reviewed</span>' : ''}
              ${record.fullTextAvailable ? '<span class="fulltext-badge">Full Text Available</span>' : ''}
            </div>
            <h3 class="record-title">${this.highlightMatches(record.title, this.state.query)}</h3>
            <div class="record-authors">
              ${authorsHtml} — <em>${this.escapeHtml(record.journalOrSource)}</em> (${record.year}) | DOI: ${this.escapeHtml(record.doi)}
            </div>
            <p class="record-abstract">${this.highlightMatches(record.abstract, this.state.query)}</p>
            <div class="record-tags">${tagsHtml}</div>
            <div class="record-actions">
              <button type="button" class="rec-action-btn cite-trigger" data-id="${record.accessionId}">❝ Cite</button>
              <button type="button" class="rec-action-btn save-trigger ${saved ? 'saved' : ''}" data-id="${record.accessionId}">
                ${saved ? '★ Saved' : '☆ Save to Library'}
              </button>
              <button type="button" class="rec-action-btn related-trigger" data-discipline="${this.escapeHtml(record.discipline)}">
                Cited by ${record.citedBy} · Related Articles
              </button>
              ${
                record.fullTextAvailable
                  ? `<a href="${record.fullTextUrl}" target="_blank" rel="noopener" class="rec-action-btn">Access Repository ↗</a>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');

    this.bindCardEvents(listEl);
    this.renderPagination(totalPages);
  }

  private bindCardEvents(container: HTMLElement): void {
    container.querySelectorAll<HTMLButtonElement>('.cite-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (!id) return;
        const rec = this.engine.getRecordById(id);
        if (rec) this.openCitationModal(rec);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('.save-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (!id) return;
        this.engine.toggleSaved(id);
        this.updateSavedBadge();
        this.render();
      });
    });

    container.querySelectorAll<HTMLButtonElement>('.related-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const discipline = btn.dataset.discipline as Discipline | undefined;
        if (!discipline) return;
        this.state.discipline = discipline;
        const select = document.getElementById('facetDiscipline') as HTMLSelectElement | null;
        if (select) select.value = discipline;
        this.currentPage = 1;
        this.render();
      });
    });

    container.querySelectorAll<HTMLElement>('.record-tag').forEach((tag) => {
      tag.addEventListener('click', () => {
        const desc = tag.dataset.desc;
        if (!desc) return;
        this.state.query = `"${desc}"`;
        const input = document.getElementById('dbQueryInput') as HTMLInputElement | null;
        if (input) input.value = this.state.query;
        this.currentPage = 1;
        this.render();
      });
    });
  }

  private renderPagination(totalPages: number): void {
    const pagEl = document.getElementById('dbPagination');
    if (!pagEl) return;
    if (totalPages <= 1) {
      pagEl.innerHTML = '';
      return;
    }

    pagEl.innerHTML = Array.from({ length: totalPages }, (_, idx) => {
      const page = idx + 1;
      return `<button type="button" class="page-btn ${page === this.currentPage ? 'active' : ''}" data-page="${page}">${page}</button>`;
    }).join('');

    pagEl.querySelectorAll<HTMLButtonElement>('.page-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.currentPage = Number(btn.dataset.page);
        this.render();
        document.getElementById('database')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  private openCitationModal(record: AcademicRecord): void {
    this.activeModalRecord = record;
    this.updateModalCitationText();
    document.getElementById('citationModal')?.classList.add('open');
  }

  private closeCitationModal(): void {
    document.getElementById('citationModal')?.classList.remove('open');
    this.activeModalRecord = null;
  }

  private updateModalCitationText(): void {
    const box = document.getElementById('citationOutput');
    if (!box || !this.activeModalRecord) return;
    box.textContent = this.engine.formatCitation(this.activeModalRecord, this.activeCitationFormat);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AcademicAppController();
  app.init();
});
