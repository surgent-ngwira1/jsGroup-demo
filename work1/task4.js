async function loadPieChart() {
  const res = await fetch("http://localhost:3000/sold_products");
  const data = await res.json();

  new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: data.map(item => item.category),
      datasets: [{
        data: data.map(item => item.count)
      }]
    }
  });
}

async function loadBarChart() {
  const res = await fetch("http://localhost:3000/top_products");
  const data = await res.json();

  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: data.map(item => item.name),
      datasets: [{
        label: "Top Products",
        data: data.map(item => item.sales)
      }]
    }
  });
}

async function loadLineChart() {
  const res = await fetch("http://localhost:3000/visitors");
  const data = await res.json();

  new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: data.map(item => item.date),
      datasets: [{
        label: "Visitors",
        data: data.map(item => item.count),
        fill: false,
        borderColor: "blue"
      }]
    }
  });
}

async function loadScatterChart() {
  const res = await fetch("http://localhost:3000/sales");
  const data = await res.json();

  new Chart(document.getElementById("scatterChart"), {
    type: "scatter",
    data: {
      datasets: [{
        label: "Sales",
        data: data.map(item => ({ x: item.x, y: item.y }))
      }]
    }
  });
}

loadPieChart();
loadBarChart();
loadLineChart();
loadScatterChart()