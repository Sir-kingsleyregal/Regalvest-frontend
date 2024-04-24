function generateDateRange(startRange, days) {
    const startDate = new Date(); // Get current date
    const nextStartDate = new Date(startDate); // Clone the start date for manipulation
    nextStartDate.setDate(startDate.getDate() + startRange); // Set start date 'startRange' days from now

    const dateRange = [];

    for (let i = 0; i < days; i++) {
        const currentDate = new Date(nextStartDate);
        currentDate.setDate(nextStartDate.getDate() + i);
        const formattedDate = formatDate(currentDate, i, startRange);
        dateRange.push(formattedDate);
    }

    return dateRange;
}

function formatDate(date, daysOffset, startRange) {
    const currentDate = new Date();
    const tomorrowDate = new Date(currentDate);
    tomorrowDate.setDate(currentDate.getDate() + 1);

    let label;
    if (date.toDateString() === currentDate.toDateString()) {
        label = 'Today';
    } else if (date.toDateString() === tomorrowDate.toDateString()) {
        label = 'Tomorrow';
    } else {
        const daysLabel = `${daysOffset + startRange} days`;
        label = daysLabel;
    }

    return {
        label: `${label} - (${date.toLocaleDateString('en-US', getDateOptions())})`,
        value: date
    };
}


function getDateOptions() {
    return {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
    };
}

export default generateDateRange;
