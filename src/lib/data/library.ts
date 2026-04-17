export type Category = 'Dogs' | 'Cats' | 'Exotic Pets' | 'General Care';

export const LIBRARY_CATEGORIES: Category[] = ['Dogs', 'Cats', 'Exotic Pets', 'General Care'];

export const libraryData = [
  {
    id: 'vaccination-schedule',
    category: 'Dogs' as Category,
    date: 'Apr 10, 2026',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600',
    title: {
      en: 'Essential Dog Vaccination Schedule',
      el: 'Βασικό Πρόγραμμα Εμβολιασμού Σκύλων'
    },
    summary: {
      en: 'Learn the critical timelines for puppy shots and adult boosters to keep your canine companion protected year-round.',
      el: 'Μάθετε τα κρίσιμα χρονοδιαγράμματα για τα εμβόλια των κουταβιών και τις αναμνηστικές δόσεις για την προστασία του σκύλου σας όλο το χρόνο.'
    }
  },
  {
    id: 'feline-nutrition',
    category: 'Cats' as Category,
    date: 'Mar 22, 2026',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=600',
    title: {
      en: 'Feline Nutrition: Wet vs Dry Food',
      el: 'Διατροφή Γάτας: Υγρή vs Ξηρά Τροφή'
    },
    summary: {
      en: 'A comprehensive debate on the optimal feline diet to prevent kidney failure and obesity.',
      el: 'Μια ολοκληρωμένη συζήτηση για την ιδανική διατροφή των αιλουροειδών για την πρόληψη της νεφρικής ανεπάρκειας και της παχυσαρκίας.'
    }
  },
  {
    id: 'summer-care',
    category: 'General Care' as Category,
    date: 'Jun 05, 2026',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600',
    title: {
      en: 'Summer Heat & Pet Safety',
      el: 'Καλοκαιρινή Ζέστη & Ασφάλεια Κατοικίδιων'
    },
    summary: {
      en: 'Crucial steps to identify heatstroke in animals and keep them cool during the scorching summer months.',
      el: 'Κρίσιμα βήματα για την αναγνώριση της θερμοπληξίας στα ζώα και τη δροσιά τους κατά τους καυτούς καλοκαιρινούς μήνες.'
    }
  },
  {
    id: 'exotic-stress',
    category: 'Exotic Pets' as Category,
    date: 'Feb 14, 2026',
    image: 'https://images.unsplash.com/photo-1425082661705-1834bfd0999c?auto=format&fit=crop&q=80&w=600',
    title: {
      en: 'Managing Environmental Stress in Birds',
      el: 'Διαχείριση Περιβαλλοντικού Στρες σε Πτηνά'
    },
    summary: {
      en: 'Discover how cage placement, lighting, and ambient noise affect the psychological health of your exotic bird.',
      el: 'Ανακαλύψτε πώς η τοποθέτηση του κλουβιού, ο φωτισμός και ο θόρυβος επηρεάζουν την ψυχολογική υγεία του πτηνού σας.'
    }
  }
];
