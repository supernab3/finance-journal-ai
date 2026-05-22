export const LANGUAGE_COOKIE = "finance-journal-ai-language";
export const DEFAULT_LOCALE = "en";
export const LOCALES = ["en", "id"] as const;

export type Locale = (typeof LOCALES)[number];

export const languages: { code: Locale; label: string; shortLabel: string }[] = [
  { code: "en", label: "English", shortLabel: "EN" },
  { code: "id", label: "Bahasa Indonesia", shortLabel: "ID" },
];

const categoryLabelsEn: Record<string, string> = {
  Salary: "Salary",
  Freelance: "Freelance",
  Investment: "Investment",
  Food: "Food",
  Transport: "Transport",
  Housing: "Housing",
  Utilities: "Utilities",
  Shopping: "Shopping",
  Health: "Health",
  Education: "Education",
  Entertainment: "Entertainment",
  Travel: "Travel",
  Subscriptions: "Subscriptions",
  Savings: "Savings",
  Other: "Other",
  "No spending yet": "No spending yet",
};

const categoryLabelsId: Record<string, string> = {
  Salary: "Gaji",
  Freelance: "Freelance",
  Investment: "Investasi",
  Food: "Makanan",
  Transport: "Transportasi",
  Housing: "Tempat tinggal",
  Utilities: "Utilitas",
  Shopping: "Belanja",
  Health: "Kesehatan",
  Education: "Pendidikan",
  Entertainment: "Hiburan",
  Travel: "Perjalanan",
  Subscriptions: "Langganan",
  Savings: "Tabungan",
  Other: "Lainnya",
  "No spending yet": "Belum ada pengeluaran",
};

const paymentMethodLabelsEn: Record<string, string> = {
  Cash: "Cash",
  "Debit card": "Debit card",
  "Credit card": "Credit card",
  "Bank transfer": "Bank transfer",
  "E-wallet": "E-wallet",
  Other: "Other",
};

const paymentMethodLabelsId: Record<string, string> = {
  Cash: "Tunai",
  "Debit card": "Kartu debit",
  "Credit card": "Kartu kredit",
  "Bank transfer": "Transfer bank",
  "E-wallet": "E-wallet",
  Other: "Lainnya",
};

export const dictionaries = {
  en: {
    common: {
      appName: "Finance Journal AI",
      language: "Language",
      english: "English",
      indonesian: "Bahasa Indonesia",
      addTransaction: "Add transaction",
      createAccount: "Create account",
      login: "Login",
      register: "Register",
      cancel: "Cancel",
      save: "Save",
      view: "View",
      apply: "Apply",
      prepared: "Prepared",
      noNote: "No note",
      other: "Other",
      signedInAs: "Signed in as",
    },
    brand: {
      tagline: "Smart money journal",
    },
    nav: {
      dashboard: "Dashboard",
      transactions: "Transactions",
      budgets: "Budgets",
      reports: "Reports",
      ai: "AI",
      settings: "Settings",
      home: "Home",
      journal: "Journal",
    },
    shell: {
      workspaceLabel: "Workspace",
      mobileLabel: "Mobile",
      searchLabel: "Search transactions",
      searchPrompt: "Track every cashflow decision",
      accountMenu: "Account menu",
      notifications: "Notifications",
      notificationCenter: "Notification center",
      notificationEmptyTitle: "No urgent alerts",
      notificationEmptyDescription:
        "Budget, report, and AI reminders will appear here as your journal grows.",
      aiCoachTitle: "AI money coach",
      aiCoachDescription: "Generate monthly insight after adding transactions and budgets.",
      openAssistant: "Open assistant",
    },
    landing: {
      primaryNavLabel: "Primary",
      login: "Login",
      startFree: "Start free",
      openApp: "Open app",
      badge: "Premium finance journal with AI behavior analysis",
      title: "Know where your money went, what changed, and what to do next.",
      description:
        "Finance Journal AI combines secure transaction tracking, budgets, reports, and structured Gemini insights in a mobile-first fintech workspace.",
      alreadyHaveAccount: "I already have an account",
      trustItems: ["Supabase RLS", "Server-side AI routes", "Vercel-ready"],
      currentBalance: "Current balance",
      income: "Income",
      expense: "Expense",
      geminiInsight: "Gemini insight",
      sampleInsight:
        "Food is your largest expense category. If daily discretionary spend stays below {daily}, projected month-end balance improves by {balance}.",
      footer: "Built to keep API keys and user-owned data behind server-side boundaries.",
      features: [
        {
          title: "Crystal-clear reports",
          description: "Income, expenses, category mix, and daily cashflow in one calm dashboard.",
        },
        {
          title: "Budgets that breathe",
          description: "Track category limits and see risk before overspending becomes habit.",
        },
        {
          title: "Gemini-powered insight",
          description:
            "Ask for a monthly behavior readout with warnings, tips, and balance prediction.",
        },
      ],
    },
    auth: {
      loginTitle: "Welcome back",
      loginDescription: "Sign in to continue tracking your money behavior.",
      registerTitle: "Create your workspace",
      registerDescription: "Start a secure finance journal and unlock AI money insights.",
      authenticationError: "Authentication error",
      fullName: "Full name",
      fullNamePlaceholder: "Alex Morgan",
      email: "Email",
      emailPlaceholder: "you@example.com",
      password: "Password",
      passwordPlaceholder: "Minimum 6 characters",
      accountCreated: "Account created",
      welcomeBack: "Welcome back",
      alreadyHaveAccount: "Already have an account?",
      newToApp: "New to Finance Journal AI?",
      genericFailure: "Authentication failed. Check your Supabase configuration.",
      invalidCredentials: "Invalid email or password.",
    },
    dashboard: {
      title: "Dashboard",
      description: "Your monthly money posture, budget risk, and cashflow movement.",
      currentBalance: "Current balance",
      currentBalanceDetail: "Income minus expense for the selected month.",
      monthlyIncome: "Monthly income",
      monthlyIncomeDetail: "All income entries this month.",
      monthlyExpense: "Monthly expense",
      topCategory: "Top category: {category}",
      netSavings: "Net savings",
      goal: "Goal: {amount}",
      budgetTracking: "Budget tracking",
      remaining: "{amount} remaining",
      overBudget: "{amount} over budget",
      noBudgetsTitle: "No budgets yet",
      noBudgetsDescription: "Create category budgets to catch overspending before it compounds.",
      createBudget: "Create budget",
      recentJournal: "Recent journal",
      viewAll: "View all",
      noTransactionsTitle: "No transactions this month",
      noTransactionsDescription: "Add your first income or expense to activate analytics.",
    },
    transactions: {
      title: "Transactions",
      description: "Filter income and expenses by month, type, and category.",
      searchLabel: "Search transactions",
      searchPlaceholder: "Search note, category, method, date, or amount",
      allTypes: "All types",
      allCategories: "All categories",
      date: "Date",
      category: "Category",
      note: "Note",
      method: "Method",
      amount: "Amount",
      actions: "Actions",
      editTransaction: "Edit transaction",
      deleteTransaction: "Delete transaction",
      noTransactionsTitle: "No transactions found",
      noTransactionsDescription:
        "Adjust filters or add a transaction to start building your finance journal.",
      formType: "Type",
      formAmount: "Amount (IDR)",
      formCategory: "Category",
      formDate: "Date",
      paymentMethod: "Payment method",
      notePlaceholder: "Optional detail, merchant, context, or why it mattered.",
      saveTransaction: "Save transaction",
      addTransaction: "Add transaction",
      couldNotSaveTitle: "Could not save transaction",
      typeIncome: "Income",
      typeExpense: "Expense",
      journalEntry: "Journal entry",
      newDescription: "Record income or expense with category, date, method, and optional note.",
      editDescription: "Update the transaction details without changing ownership.",
    },
    budgets: {
      title: "Budgets",
      description: "Set category limits and watch progress against actual spending.",
      createOrUpdate: "Create or update budget",
      category: "Category",
      month: "Month",
      limit: "Limit (IDR)",
      saveBudget: "Save budget",
      spentFrom: "{spent} spent from {limit}",
      percentUsed: "{percent}% used",
      left: "{amount} left",
      over: "{amount} over",
      deleteBudget: "Delete budget",
      noBudgetsTitle: "No budgets yet",
      noBudgetsDescription:
        "Create your first monthly category budget. It will appear here with progress against transactions.",
    },
    reports: {
      title: "Reports",
      description: "Visualize income vs expense, category concentration, and daily cashflow.",
      income: "Income",
      expense: "Expense",
      savingsRate: "Savings rate",
      savingsRateDetail: "Net savings divided by income.",
      noReportTitle: "No report data yet",
      noReportDescription: "Add transactions for this month to generate charts and report summaries.",
      emailIntegration: "Email report integration",
      emailDescription:
        "The API route is prepared for Gmail delivery after OAuth or a mail provider is configured.",
    },
    ai: {
      eyebrow: "AI Assistant",
      title: "Understand your financial behavior",
      description:
        "Generate structured Gemini JSON insights from your private transaction and budget data.",
      cardTitle: "Gemini financial insight",
      generate: "Generate insight",
      generated: "Gemini insight generated",
      failed: "AI insight failed.",
      predictedBalance: "Predicted balance:",
      confidence: "{level} confidence",
      biggestExpenseCategory: "Biggest expense category",
      warnings: "Warnings",
      noWarnings: "No overspending warnings detected.",
      savingTips: "Saving tips",
      emptyPrompt: "Choose a month and generate your first AI financial behavior readout.",
      recentInsights: "Recent insights",
      recentEmpty: "Generated insights will be stored here per user through Supabase RLS.",
      responseLanguageName: "English",
      promptLanguageInstruction:
        "Respond in English for every user-facing string inside the JSON values.",
    },
    settings: {
      eyebrow: "Account",
      title: "Settings",
      description: "Manage profile defaults used across dashboards, reports, and AI insight.",
      profilePreferences: "Profile preferences",
      fullName: "Full name",
      fullNamePlaceholder: "Your name",
      currency: "Currency",
      monthlySavingsGoal: "Monthly savings goal (IDR)",
      currentTarget: "Current target: {amount}",
      languagePreference: "Language preference",
      languageDescription: "Choose the language used across the app and AI assistant.",
      saveSettings: "Save settings",
      securityPosture: "Security posture",
      serverSafeguards: "Server-side safeguards",
      safeguardDescription:
        "Mutations use the authenticated Supabase session and ignore client-submitted user ownership.",
      signOut: "Sign out",
    },
    charts: {
      dailyCashflow: "Daily cashflow",
      expenseByCategory: "Expense by category",
      incomeVsExpense: "Income vs expense",
      addTransactions: "Add transactions to reveal cashflow.",
      noExpenseCategories: "No expense categories yet.",
      netCashflowTrend: "Net cashflow trend",
      categorySpending: "Category spending",
      income: "Income",
      expense: "Expense",
      net: "Net",
      value: "Value",
    },
    errors: {
      somethingNeedsAttention: "Something needs attention",
      workspaceCouldNotLoad: "The finance workspace could not load.",
      tryAgain: "Try again",
      invalidRequest: "Invalid request.",
      unauthorized: "Unauthorized",
      unableToValidateSession: "Unable to validate your session.",
      unableToLoadFinanceData: "Unable to load finance data for AI insight.",
      geminiMissing: "GEMINI_API_KEY is not configured.",
      insightSaveFailed: "Insight generated, but saving it failed.",
      geminiFailed: "Gemini insight generation failed.",
    },
    actions: {
      fixHighlightedFields: "Please fix the highlighted fields.",
      transactionSaveFailed: "Could not save transaction. Check your connection and try again.",
      transactionUpdateFailed:
        "Could not update transaction. Check your connection and try again.",
      transactionDeleteFailed:
        "Could not delete transaction. Check your connection and try again.",
      fixBudgetFields: "Please fix the budget fields.",
      budgetSaveFailed: "Could not save budget. Check your connection and try again.",
      budgetSaved: "Budget saved.",
      budgetDeleteFailed: "Could not delete budget. Check your connection and try again.",
      fixProfileFields: "Please fix the profile fields.",
      settingsSaveFailed: "Could not save settings. Check your connection and try again.",
      settingsSaved: "Settings saved.",
      emailPrepareFailed: "Unable to prepare email report data.",
      emailSaveFailed: "Unable to save email report draft.",
      emailPrepared:
        "Gmail delivery is prepared. Connect Gmail OAuth or a mail provider, then replace this draft step with send logic.",
    },
    validation: {
      "Amount must be a number.": "Amount must be a number.",
      "Amount must be greater than zero.": "Amount must be greater than zero.",
      "Amount is too large.": "Amount is too large.",
      "Choose a valid category.": "Choose a valid category.",
      "Note must be 240 characters or less.": "Note must be 240 characters or less.",
      "Use a valid transaction date.": "Use a valid transaction date.",
      "Choose a valid payment method.": "Choose a valid payment method.",
      "Choose a category.": "Choose a category.",
      "Category is too long.": "Category is too long.",
      "Use a valid month.": "Use a valid month.",
      "Budget must be a number.": "Budget must be a number.",
      "Budget must be greater than zero.": "Budget must be greater than zero.",
      "Budget is too large.": "Budget is too large.",
      "Name is too long.": "Name is too long.",
      "Currency must be a 3-letter ISO code.": "Currency must be a 3-letter ISO code.",
      "Savings goal must be a number.": "Savings goal must be a number.",
      "Savings goal cannot be negative.": "Savings goal cannot be negative.",
      "Savings goal is too large.": "Savings goal is too large.",
    },
    categories: categoryLabelsEn,
    paymentMethods: paymentMethodLabelsEn,
    confidence: {
      low: "low",
      medium: "medium",
      high: "high",
    },
  },
  id: {
    common: {
      appName: "Finance Journal AI",
      language: "Bahasa",
      english: "English",
      indonesian: "Bahasa Indonesia",
      addTransaction: "Tambah transaksi",
      createAccount: "Buat akun",
      login: "Masuk",
      register: "Daftar",
      cancel: "Batal",
      save: "Simpan",
      view: "Lihat",
      apply: "Terapkan",
      prepared: "Siap",
      noNote: "Tidak ada catatan",
      other: "Lainnya",
      signedInAs: "Masuk sebagai",
    },
    brand: {
      tagline: "Jurnal uang pintar",
    },
    nav: {
      dashboard: "Dasbor",
      transactions: "Transaksi",
      budgets: "Anggaran",
      reports: "Laporan",
      ai: "AI",
      settings: "Pengaturan",
      home: "Beranda",
      journal: "Jurnal",
    },
    shell: {
      workspaceLabel: "Workspace",
      mobileLabel: "Mobile",
      searchLabel: "Cari transaksi",
      searchPrompt: "Catat setiap keputusan arus kas",
      accountMenu: "Menu akun",
      notifications: "Notifikasi",
      notificationCenter: "Pusat notifikasi",
      notificationEmptyTitle: "Belum ada peringatan penting",
      notificationEmptyDescription:
        "Pengingat anggaran, laporan, dan AI akan muncul di sini seiring jurnalmu bertambah.",
      aiCoachTitle: "Pelatih uang AI",
      aiCoachDescription: "Buat insight bulanan setelah menambahkan transaksi dan anggaran.",
      openAssistant: "Buka asisten",
    },
    landing: {
      primaryNavLabel: "Navigasi utama",
      login: "Masuk",
      startFree: "Mulai gratis",
      openApp: "Buka app",
      badge: "Jurnal keuangan premium dengan analisis perilaku AI",
      title: "Pahami ke mana uangmu pergi, apa yang berubah, dan langkah berikutnya.",
      description:
        "Finance Journal AI menggabungkan pencatatan transaksi yang aman, anggaran, laporan, dan insight Gemini terstruktur dalam workspace fintech yang mobile-first.",
      alreadyHaveAccount: "Saya sudah punya akun",
      trustItems: ["Supabase RLS", "Route AI sisi server", "Siap Vercel"],
      currentBalance: "Saldo saat ini",
      income: "Pemasukan",
      expense: "Pengeluaran",
      geminiInsight: "Insight Gemini",
      sampleInsight:
        "Makanan adalah kategori pengeluaran terbesar. Jika belanja harian fleksibel tetap di bawah {daily}, proyeksi saldo akhir bulan membaik sebesar {balance}.",
      footer: "Dibangun untuk menjaga API key dan data milik pengguna tetap di sisi server.",
      features: [
        {
          title: "Laporan yang jernih",
          description:
            "Pemasukan, pengeluaran, komposisi kategori, dan arus kas harian dalam satu dasbor yang tenang.",
        },
        {
          title: "Anggaran yang fleksibel",
          description:
            "Pantau batas kategori dan lihat risiko sebelum pengeluaran berlebih menjadi kebiasaan.",
        },
        {
          title: "Insight bertenaga Gemini",
          description:
            "Minta rangkuman perilaku bulanan dengan peringatan, tips, dan prediksi saldo.",
        },
      ],
    },
    auth: {
      loginTitle: "Selamat datang kembali",
      loginDescription: "Masuk untuk melanjutkan pelacakan perilaku uangmu.",
      registerTitle: "Buat workspace kamu",
      registerDescription: "Mulai jurnal keuangan aman dan buka insight uang berbasis AI.",
      authenticationError: "Kesalahan autentikasi",
      fullName: "Nama lengkap",
      fullNamePlaceholder: "Nabil Tesnet",
      email: "Email",
      emailPlaceholder: "kamu@example.com",
      password: "Kata sandi",
      passwordPlaceholder: "Minimal 6 karakter",
      accountCreated: "Akun dibuat",
      welcomeBack: "Selamat datang kembali",
      alreadyHaveAccount: "Sudah punya akun?",
      newToApp: "Baru di Finance Journal AI?",
      genericFailure: "Autentikasi gagal. Periksa konfigurasi Supabase.",
      invalidCredentials: "Email atau kata sandi tidak valid.",
    },
    dashboard: {
      title: "Dasbor",
      description: "Posisi uang bulanan, risiko anggaran, dan pergerakan arus kas kamu.",
      currentBalance: "Saldo saat ini",
      currentBalanceDetail: "Pemasukan dikurangi pengeluaran untuk bulan yang dipilih.",
      monthlyIncome: "Pemasukan bulanan",
      monthlyIncomeDetail: "Semua entri pemasukan bulan ini.",
      monthlyExpense: "Pengeluaran bulanan",
      topCategory: "Kategori teratas: {category}",
      netSavings: "Tabungan bersih",
      goal: "Target: {amount}",
      budgetTracking: "Pelacakan anggaran",
      remaining: "Sisa {amount}",
      overBudget: "Melebihi anggaran {amount}",
      noBudgetsTitle: "Belum ada anggaran",
      noBudgetsDescription:
        "Buat anggaran kategori untuk menangkap pengeluaran berlebih sebelum menumpuk.",
      createBudget: "Buat anggaran",
      recentJournal: "Jurnal terbaru",
      viewAll: "Lihat semua",
      noTransactionsTitle: "Belum ada transaksi bulan ini",
      noTransactionsDescription:
        "Tambahkan pemasukan atau pengeluaran pertama untuk mengaktifkan analitik.",
    },
    transactions: {
      title: "Transaksi",
      description: "Filter pemasukan dan pengeluaran berdasarkan bulan, tipe, dan kategori.",
      searchLabel: "Cari transaksi",
      searchPlaceholder: "Cari catatan, kategori, metode, tanggal, atau nominal",
      allTypes: "Semua tipe",
      allCategories: "Semua kategori",
      date: "Tanggal",
      category: "Kategori",
      note: "Catatan",
      method: "Metode",
      amount: "Jumlah",
      actions: "Aksi",
      editTransaction: "Edit transaksi",
      deleteTransaction: "Hapus transaksi",
      noTransactionsTitle: "Transaksi tidak ditemukan",
      noTransactionsDescription:
        "Sesuaikan filter atau tambahkan transaksi untuk mulai membangun jurnal keuangan.",
      formType: "Tipe",
      formAmount: "Jumlah (IDR)",
      formCategory: "Kategori",
      formDate: "Tanggal",
      paymentMethod: "Metode pembayaran",
      notePlaceholder: "Detail opsional, merchant, konteks, atau alasannya.",
      saveTransaction: "Simpan transaksi",
      addTransaction: "Tambah transaksi",
      couldNotSaveTitle: "Transaksi tidak dapat disimpan",
      typeIncome: "Pemasukan",
      typeExpense: "Pengeluaran",
      journalEntry: "Entri jurnal",
      newDescription:
        "Catat pemasukan atau pengeluaran dengan kategori, tanggal, metode, dan catatan opsional.",
      editDescription: "Perbarui detail transaksi tanpa mengubah kepemilikan.",
    },
    budgets: {
      title: "Anggaran",
      description: "Tetapkan batas kategori dan pantau progres terhadap pengeluaran aktual.",
      createOrUpdate: "Buat atau perbarui anggaran",
      category: "Kategori",
      month: "Bulan",
      limit: "Batas (IDR)",
      saveBudget: "Simpan anggaran",
      spentFrom: "{spent} terpakai dari {limit}",
      percentUsed: "{percent}% digunakan",
      left: "Sisa {amount}",
      over: "Lebih {amount}",
      deleteBudget: "Hapus anggaran",
      noBudgetsTitle: "Belum ada anggaran",
      noBudgetsDescription:
        "Buat anggaran kategori bulanan pertama. Anggaran akan muncul di sini dengan progres terhadap transaksi.",
    },
    reports: {
      title: "Laporan",
      description: "Visualisasikan pemasukan vs pengeluaran, konsentrasi kategori, dan arus kas harian.",
      income: "Pemasukan",
      expense: "Pengeluaran",
      savingsRate: "Rasio tabungan",
      savingsRateDetail: "Tabungan bersih dibagi pemasukan.",
      noReportTitle: "Belum ada data laporan",
      noReportDescription: "Tambahkan transaksi bulan ini untuk membuat grafik dan ringkasan laporan.",
      emailIntegration: "Integrasi laporan email",
      emailDescription:
        "Route API sudah disiapkan untuk pengiriman Gmail setelah OAuth atau penyedia email dikonfigurasi.",
    },
    ai: {
      eyebrow: "Asisten AI",
      title: "Pahami perilaku keuanganmu",
      description:
        "Buat insight JSON Gemini terstruktur dari data transaksi dan anggaran pribadimu.",
      cardTitle: "Insight keuangan Gemini",
      generate: "Buat insight",
      generated: "Insight Gemini dibuat",
      failed: "Insight AI gagal.",
      predictedBalance: "Prediksi saldo:",
      confidence: "Keyakinan {level}",
      biggestExpenseCategory: "Kategori pengeluaran terbesar",
      warnings: "Peringatan",
      noWarnings: "Tidak ada peringatan pengeluaran berlebih.",
      savingTips: "Tips menabung",
      emptyPrompt: "Pilih bulan dan buat pembacaan perilaku keuangan AI pertama.",
      recentInsights: "Insight terbaru",
      recentEmpty: "Insight yang dibuat akan disimpan per pengguna melalui Supabase RLS.",
      responseLanguageName: "Bahasa Indonesia",
      promptLanguageInstruction:
        "Jawab dalam Bahasa Indonesia untuk setiap string yang terlihat oleh pengguna di nilai JSON.",
    },
    settings: {
      eyebrow: "Akun",
      title: "Pengaturan",
      description: "Kelola default profil yang digunakan di dasbor, laporan, dan insight AI.",
      profilePreferences: "Preferensi profil",
      fullName: "Nama lengkap",
      fullNamePlaceholder: "Nama kamu",
      currency: "Mata uang",
      monthlySavingsGoal: "Target tabungan bulanan (IDR)",
      currentTarget: "Target saat ini: {amount}",
      languagePreference: "Preferensi bahasa",
      languageDescription: "Pilih bahasa untuk app dan asisten AI.",
      saveSettings: "Simpan pengaturan",
      securityPosture: "Postur keamanan",
      serverSafeguards: "Perlindungan sisi server",
      safeguardDescription:
        "Mutasi memakai sesi Supabase yang terautentikasi dan mengabaikan kepemilikan pengguna yang dikirim dari klien.",
      signOut: "Keluar",
    },
    charts: {
      dailyCashflow: "Arus kas harian",
      expenseByCategory: "Pengeluaran per kategori",
      incomeVsExpense: "Pemasukan vs pengeluaran",
      addTransactions: "Tambahkan transaksi untuk melihat arus kas.",
      noExpenseCategories: "Belum ada kategori pengeluaran.",
      netCashflowTrend: "Tren arus kas bersih",
      categorySpending: "Belanja kategori",
      income: "Pemasukan",
      expense: "Pengeluaran",
      net: "Bersih",
      value: "Nilai",
    },
    errors: {
      somethingNeedsAttention: "Ada yang perlu diperhatikan",
      workspaceCouldNotLoad: "Workspace keuangan tidak dapat dimuat.",
      tryAgain: "Coba lagi",
      invalidRequest: "Permintaan tidak valid.",
      unauthorized: "Tidak terotorisasi",
      unableToValidateSession: "Sesi tidak dapat divalidasi.",
      unableToLoadFinanceData: "Data keuangan untuk insight AI tidak dapat dimuat.",
      geminiMissing: "GEMINI_API_KEY belum dikonfigurasi.",
      insightSaveFailed: "Insight dibuat, tetapi gagal disimpan.",
      geminiFailed: "Pembuatan insight Gemini gagal.",
    },
    actions: {
      fixHighlightedFields: "Perbaiki field yang ditandai.",
      transactionSaveFailed: "Transaksi tidak dapat disimpan. Periksa koneksi lalu coba lagi.",
      transactionUpdateFailed: "Transaksi tidak dapat diperbarui. Periksa koneksi lalu coba lagi.",
      transactionDeleteFailed: "Transaksi tidak dapat dihapus. Periksa koneksi lalu coba lagi.",
      fixBudgetFields: "Perbaiki field anggaran.",
      budgetSaveFailed: "Anggaran tidak dapat disimpan. Periksa koneksi lalu coba lagi.",
      budgetSaved: "Anggaran disimpan.",
      budgetDeleteFailed: "Anggaran tidak dapat dihapus. Periksa koneksi lalu coba lagi.",
      fixProfileFields: "Perbaiki field profil.",
      settingsSaveFailed: "Pengaturan tidak dapat disimpan. Periksa koneksi lalu coba lagi.",
      settingsSaved: "Pengaturan disimpan.",
      emailPrepareFailed: "Data laporan email tidak dapat disiapkan.",
      emailSaveFailed: "Draf laporan email tidak dapat disimpan.",
      emailPrepared:
        "Pengiriman Gmail sudah disiapkan. Hubungkan OAuth Gmail atau penyedia email, lalu ganti langkah draf ini dengan logika pengiriman.",
    },
    validation: {
      "Amount must be a number.": "Jumlah harus berupa angka.",
      "Amount must be greater than zero.": "Jumlah harus lebih besar dari nol.",
      "Amount is too large.": "Jumlah terlalu besar.",
      "Choose a valid category.": "Pilih kategori yang valid.",
      "Note must be 240 characters or less.": "Catatan maksimal 240 karakter.",
      "Use a valid transaction date.": "Gunakan tanggal transaksi yang valid.",
      "Choose a valid payment method.": "Pilih metode pembayaran yang valid.",
      "Choose a category.": "Pilih kategori.",
      "Category is too long.": "Kategori terlalu panjang.",
      "Use a valid month.": "Gunakan bulan yang valid.",
      "Budget must be a number.": "Anggaran harus berupa angka.",
      "Budget must be greater than zero.": "Anggaran harus lebih besar dari nol.",
      "Budget is too large.": "Anggaran terlalu besar.",
      "Name is too long.": "Nama terlalu panjang.",
      "Currency must be a 3-letter ISO code.": "Mata uang harus berupa kode ISO 3 huruf.",
      "Savings goal must be a number.": "Target tabungan harus berupa angka.",
      "Savings goal cannot be negative.": "Target tabungan tidak boleh negatif.",
      "Savings goal is too large.": "Target tabungan terlalu besar.",
    },
    categories: categoryLabelsId,
    paymentMethods: paymentMethodLabelsId,
    confidence: {
      low: "rendah",
      medium: "sedang",
      high: "tinggi",
    },
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly Widen<Item>[]
    : T extends Record<string, unknown>
      ? { [Key in keyof T]: Widen<T[Key]> }
      : T;

export type TranslationDictionary = Widen<(typeof dictionaries)["en"]>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && LOCALES.includes(value as Locale);
}

export function normalizeLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDictionary(locale: Locale = DEFAULT_LOCALE): TranslationDictionary {
  return dictionaries[locale] as TranslationDictionary;
}

export function getDateLocale(locale: Locale) {
  return locale === "id" ? "id-ID" : "en-US";
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

export function translateCategory(t: TranslationDictionary, category: string | null | undefined) {
  if (!category) {
    return t.categories.Other;
  }

  return t.categories[category] ?? category;
}

export function translatePaymentMethod(
  t: TranslationDictionary,
  method: string | null | undefined,
) {
  if (!method) {
    return t.paymentMethods.Other;
  }

  return t.paymentMethods[method] ?? method;
}

export function translateTransactionType(t: TranslationDictionary, type: string) {
  return type === "income" ? t.transactions.typeIncome : t.transactions.typeExpense;
}

export function translateFieldErrors(
  fieldErrors: Record<string, string[] | undefined>,
  locale: Locale,
) {
  const messages = getDictionary(locale).validation;

  return Object.fromEntries(
    Object.entries(fieldErrors).map(([field, errors]) => [
      field,
      errors?.map((message) => messages[message as keyof typeof messages] ?? message),
    ]),
  );
}
