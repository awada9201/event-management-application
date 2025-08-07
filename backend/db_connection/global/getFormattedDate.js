function getFormattedDate() {
    const date = new Date();
    return date.toLocaleDateString(); // Localized date format
}

module.exports = getFormattedDate;