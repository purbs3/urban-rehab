// 1. मल्टी-करेंसी फॉर्मैटर (Euro / INR)
export function formatCurrency(amount: number, currency: "INR" | "EUR" = "INR") {
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "it-IT", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: 0,
    }).format(amount);
}

// 2. इंटरनेशनल टाइमज़ोन कन्वर्टर
// उदाहरण: भारत का डॉक्टर 5 PM सेट करता है, तो इटली के मरीज़ को 1:30 PM (CET) दिखेगा
export function formatToUserTimezone(dateString: string, userTimezone: string) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
        timeZone: userTimezone,
        hour: "numeric",
        minute: "numeric",
        hour12: true,
        weekday: "short",
        month: "short",
        day: "numeric"
    }).format(date);
}

// 3. ग्लोबल प्राइसिंग लॉजिक (आप इसे API से भी ला सकते हैं)
export const convertPrice = (priceInINR: number, targetCurrency: "INR" | "EUR") => {
    const conversionRate = 0.011; // 1 INR = ~0.011 EUR (इसे डायनामिक किया जा सकता है)
    if (targetCurrency === "EUR") {
        return Math.ceil(priceInINR * conversionRate);
    }
    return priceInINR;
};