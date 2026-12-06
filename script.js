//Select the filter form, dropdown & table rows
const filterForm = document.querySelector("#device-filter");
const deviceSelect = document.querySelector("#device");
const trafficRows = document.querySelectorAll("tbody tr");

//Filter traffic statistics by selected device
function filterTraffic(event) {
    event.preventDefault();

    const selectedDevice = deviceSelect.value;

    trafficRows.forEach(function(row) {
        const device = row.dataset.device;

        row.hidden = selectedDevice !=="all" &&
            device !== selectedDevice;
    });
}

//Run filtering when the form is submitted
if (filterForm) {
    filterForm.addEventListener("submit", filterTraffic);
}
