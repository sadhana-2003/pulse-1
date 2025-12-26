
function fetchMockReviews(company, source, startDate, endDate) {
  return [
    {
      title: "Great tool for teams",
      review: "Helps us collaborate better across departments.",
      date: "2023-05-12",
      additional_info: {
        rating: "5",
        reviewer: "Project Manager",
        source: source
      }
    },
    {
      title: "Good but pricey",
      review: "Features are solid, but subscription cost is high.",
      date: "2023-09-01",
      additional_info: {
        rating: "4",
        reviewer: "CTO",
        source: source
      }
    }
  ].filter(r => r.date >= startDate && r.date <= endDate);
}

document.getElementById("scraperForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const company = document.getElementById("company").value.trim();
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const source = document.getElementById("source").value;

  if (!company || !startDate || !endDate) {
    alert("Please fill all fields.");
    return;
  }

  const reviews = fetchMockReviews(company, source, startDate, endDate);

  const payload = {
    company,
    source,
    start_date: startDate,
    end_date: endDate,
    count: reviews.length,
    reviews
  };

  document.getElementById("output").textContent = JSON.stringify(payload, null, 2);
});