const storageKey = 'incomeExpenseEntries';

export function saveEntry(entry) {
    const entries = getEntries();
    entries.push(entry);
    localStorage.setItem(storageKey, JSON.stringify(entries));
}

export function getEntries() {
    const entries = localStorage.getItem(storageKey);
    return entries ? JSON.parse(entries) : [];
}

export function deleteEntry(index) {
    const entries = getEntries();
    entries.splice(index, 1);
    localStorage.setItem(storageKey, JSON.stringify(entries));
}