const residentName = document.getElementById("residentName");
const flatNumber = document.getElementById("flatNumber");
const residentPhone = document.getElementById("residentPhone");
const addResidentBtn = document.getElementById("addResidentBtn");
const residentTableBody = document.getElementById("residentTableBody");
const totalResidents = document.getElementById("totalResidents");

function saveResidents() {
    const residents = [];

    residentTableBody.querySelectorAll("tr").forEach(function (row) {
        residents.push({
            name: row.cells[0].textContent,
            flat: row.cells[1].textContent,
            phone: row.cells[2].textContent
        });
    });

    localStorage.setItem("residents", JSON.stringify(residents));
}

// Load saved residents
function loadResidents() {
    const savedResidents = JSON.parse(
        localStorage.getItem("residents")
    ) || [];

    const uniqueResidents = [];
    const seen = new Set();

    savedResidents.forEach(function (resident) {
        const key = resident.name + "-" + resident.flat + "-" + resident.phone;

        if (!seen.has(key)) {
            seen.add(key);
            uniqueResidents.push(resident);
        }
    });

    localStorage.setItem("residents", JSON.stringify(uniqueResidents));

    uniqueResidents.forEach(function (resident) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = resident.name;

        const flatCell = document.createElement("td");
        flatCell.textContent = resident.flat;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = resident.phone;

        const actionCell = document.createElement("td");
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {
            row.remove();

            totalResidents.textContent =
                Number(totalResidents.textContent) - 1;

            saveResidents();
            alert("Resident deleted successfully!");
        });

        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(flatCell);
        row.appendChild(phoneCell);
        row.appendChild(actionCell);

        residentTableBody.appendChild(row);
    });

    totalResidents.textContent =
        Number(totalResidents.textContent) + uniqueResidents.length;
}

// Add resident
addResidentBtn.addEventListener("click", function () {
    const name = residentName.value.trim();
    const flat = flatNumber.value.trim();
    const phone = residentPhone.value.trim();

    if (name === "" || flat === "" || phone === "") {
        alert("Please fill all resident details.");
        return;
    }

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name;

    const flatCell = document.createElement("td");
    flatCell.textContent = flat;

    const phoneCell = document.createElement("td");
    phoneCell.textContent = phone;

    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        row.remove();

        totalResidents.textContent =
            Number(totalResidents.textContent) - 1;

        saveResidents();
        alert("Resident deleted successfully!");
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(flatCell);
    row.appendChild(phoneCell);
    row.appendChild(actionCell);

    residentTableBody.appendChild(row);

    saveResidents();

    totalResidents.textContent =
        Number(totalResidents.textContent) + 1;

    residentName.value = "";
    flatNumber.value = "";
    residentPhone.value = "";

    alert("Resident added successfully!");
});

// Call only once when page loads
loadResidents();
// Maintenance Management

const maintenanceFlat = document.getElementById("maintenanceFlat");
const maintenanceMonth = document.getElementById("maintenanceMonth");
const maintenanceAmount = document.getElementById("maintenanceAmount");
const maintenanceStatus = document.getElementById("maintenanceStatus");
const addMaintenanceBtn = document.getElementById("addMaintenanceBtn");
const maintenanceTableBody = document.getElementById("maintenanceTableBody");
const maintenanceDue = document.getElementById("maintenanceDue");

function saveMaintenance() {
    const records = [];

    maintenanceTableBody.querySelectorAll("tr").forEach(function (row) {
        records.push({
            flat: row.cells[0].textContent,
            month: row.cells[1].textContent,
            amount: row.cells[2].textContent,
            status: row.cells[3].querySelector("select").value
        });
    });

    localStorage.setItem("maintenanceRecords", JSON.stringify(records));
}

function createMaintenanceRow(record) {
    const row = document.createElement("tr");

    const flatCell = document.createElement("td");
    flatCell.textContent = record.flat;

    const monthCell = document.createElement("td");
    monthCell.textContent = record.month;

    const amountCell = document.createElement("td");
    amountCell.textContent = record.amount;

    const statusCell = document.createElement("td");
    const statusSelect = document.createElement("select");

    ["Paid", "Pending"].forEach(function (item) {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        statusSelect.appendChild(option);
    });

    statusSelect.value = record.status;

    let currentStatus = record.status;

    statusSelect.addEventListener("change", function () {
        const newStatus = this.value;

        if (currentStatus === "Pending" && newStatus === "Paid") {
            maintenanceDue.textContent =
                Number(maintenanceDue.textContent) - 1;
        } else if (currentStatus === "Paid" && newStatus === "Pending") {
            maintenanceDue.textContent =
                Number(maintenanceDue.textContent) + 1;
        }

        currentStatus = newStatus;
        saveMaintenance();
    });

    statusCell.appendChild(statusSelect);

    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        if (currentStatus === "Pending") {
            maintenanceDue.textContent =
                Number(maintenanceDue.textContent) - 1;
        }

        row.remove();
        saveMaintenance();

        alert("Maintenance record deleted!");
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(flatCell);
    row.appendChild(monthCell);
    row.appendChild(amountCell);
    row.appendChild(statusCell);
    row.appendChild(actionCell);

    maintenanceTableBody.appendChild(row);
}

function loadMaintenance() {
    const savedRecords = JSON.parse(
        localStorage.getItem("maintenanceRecords")
    ) || [];

    savedRecords.forEach(function (record) {
        createMaintenanceRow(record);
    });

    const pendingCount = savedRecords.filter(function (record) {
        return record.status === "Pending";
    }).length;

    maintenanceDue.textContent =
        Number(maintenanceDue.textContent) + pendingCount;
}

addMaintenanceBtn.addEventListener("click", function () {
    const flat = maintenanceFlat.value.trim();
    const month = maintenanceMonth.value.trim();
    const amount = Number(maintenanceAmount.value);
    const status = maintenanceStatus.value;

    if (
        flat === "" ||
        month === "" ||
        maintenanceAmount.value === "" ||
        status === ""
    ) {
        alert("Please fill all maintenance details.");
        return;
    }

    if (amount <= 0) {
        alert("Please enter a valid maintenance amount.");
        return;
    }

    const record = {
        flat: flat,
        month: month,
        amount: "₹" + amount,
        status: status
    };

    createMaintenanceRow(record);
    saveMaintenance();

    if (status === "Pending") {
        maintenanceDue.textContent =
            Number(maintenanceDue.textContent) + 1;
    }

    maintenanceFlat.value = "";
    maintenanceMonth.value = "";
    maintenanceAmount.value = "";
    maintenanceStatus.value = "";

    alert("Maintenance record added successfully!");
});

loadMaintenance();
// Complaints Management


// Complaints Section

const complaintName = document.getElementById("complaintName");
const complaintFlat = document.getElementById("complaintFlat");
const complaintTitle = document.getElementById("complaintTitle");
const complaintDescription = document.getElementById("complaintDescription");
const addComplaintBtn = document.getElementById("addComplaintBtn");
const complaintTableBody = document.getElementById("complaintTableBody");
const pendingComplaints = document.getElementById("pendingComplaints");

// Save complaints
function saveComplaints() {
    const complaints = [];

    complaintTableBody.querySelectorAll("tr").forEach(function (row) {
        complaints.push({
            name: row.cells[0].textContent,
            flat: row.cells[1].textContent,
            title: row.cells[2].textContent,
            description: row.cells[3].textContent,
            status: row.cells[4].querySelector("select").value
        });
    });

    localStorage.setItem("complaints", JSON.stringify(complaints));
}

// Create complaint row
function createComplaintRow(complaint) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = complaint.name;

    const flatCell = document.createElement("td");
    flatCell.textContent = complaint.flat;

    const titleCell = document.createElement("td");
    titleCell.textContent = complaint.title;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = complaint.description;

    // Status dropdown
    const statusCell = document.createElement("td");
    const statusSelect = document.createElement("select");

    ["Pending", "In Progress", "Resolved"].forEach(function (status) {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        statusSelect.appendChild(option);
    });

    statusSelect.value = complaint.status;

    let previousStatus = complaint.status;

    statusSelect.addEventListener("change", function () {
        const currentStatus = this.value;

        if (previousStatus === "Pending" && currentStatus !== "Pending") {
            pendingComplaints.textContent =
                Number(pendingComplaints.textContent) - 1;
        } else if (previousStatus !== "Pending" && currentStatus === "Pending") {
            pendingComplaints.textContent =
                Number(pendingComplaints.textContent) + 1;
        }

        previousStatus = currentStatus;
        saveComplaints();
    });

    statusCell.appendChild(statusSelect);

    // Delete button
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "#dc2626";

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this complaint?")) {

            if (statusSelect.value === "Pending") {
                pendingComplaints.textContent =
                    Number(pendingComplaints.textContent) - 1;
            }

            row.remove();
            saveComplaints();

            alert("Complaint deleted successfully!");
        }
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(flatCell);
    row.appendChild(titleCell);
    row.appendChild(descriptionCell);
    row.appendChild(statusCell);
    row.appendChild(actionCell);

    complaintTableBody.appendChild(row);
}

// Load saved complaints
function loadComplaints() {
    const savedComplaints = JSON.parse(
        localStorage.getItem("complaints")
    ) || [];

    complaintTableBody.innerHTML = "";

    savedComplaints.forEach(function (complaint) {
        createComplaintRow(complaint);
    });

    const pendingCount = savedComplaints.filter(function (complaint) {
        return complaint.status === "Pending";
    }).length;

    pendingComplaints.textContent = pendingCount;
}

// Add complaint
addComplaintBtn.addEventListener("click", function () {
    const name = complaintName.value.trim();
    const flat = complaintFlat.value.trim();
    const title = complaintTitle.value.trim();
    const description = complaintDescription.value.trim();

    if (name === "" || flat === "" || title === "" || description === "") {
        alert("Please fill all complaint details.");
        return;
    }

    const complaint = {
        name: name,
        flat: flat,
        title: title,
        description: description,
        status: "Pending"
    };

    createComplaintRow(complaint);
    saveComplaints();

    pendingComplaints.textContent =
        Number(pendingComplaints.textContent) + 1;

    complaintName.value = "";
    complaintFlat.value = "";
    complaintTitle.value = "";
    complaintDescription.value = "";

    alert("Complaint submitted successfully!");
});

// Load only once when page opens
loadComplaints();

// Notice Board


// Notice Board Section

const noticeTitle = document.getElementById("noticeTitle");
const noticeMessage = document.getElementById("noticeMessage");
const addNoticeBtn = document.getElementById("addNoticeBtn");
const noticeList = document.getElementById("noticeList");

// Save notices
function saveNotices() {
    const notices = [];

    noticeList.querySelectorAll(".notice-card").forEach(function (card) {
        notices.push({
            title: card.querySelector("h3").textContent,
            message: card.querySelector("p").textContent
        });
    });

    localStorage.setItem("notices", JSON.stringify(notices));
}

// Display notice
function createNotice(notice) {
    const noticeCard = document.createElement("div");
    noticeCard.className = "notice-card";

    const heading = document.createElement("h3");
    heading.textContent = notice.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = notice.message;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "#dc2626";

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this notice?")) {
            noticeCard.remove();
            saveNotices();

            alert("Notice deleted successfully!");
        }
    });

    noticeCard.appendChild(heading);
    noticeCard.appendChild(paragraph);
    noticeCard.appendChild(deleteBtn);

    noticeList.appendChild(noticeCard);
}

// Load saved notices
function loadNotices() {
    const savedNotices = JSON.parse(
        localStorage.getItem("notices")
    ) || [];

    noticeList.innerHTML = "";

    savedNotices.forEach(function (notice) {
        createNotice(notice);
    });
}

// Publish notice
addNoticeBtn.addEventListener("click", function () {
    const title = noticeTitle.value.trim();
    const message = noticeMessage.value.trim();

    if (title === "" || message === "") {
        alert("Please enter notice title and message.");
        return;
    }

    createNotice({
        title: title,
        message: message
    });

    saveNotices();

    noticeTitle.value = "";
    noticeMessage.value = "";

    alert("Notice published successfully!");
});

// Load once when page opens
loadNotices();
const visitorName = document.getElementById("visitorName");
const visitorFlat = document.getElementById("visitorFlat");
const visitorPurpose = document.getElementById("visitorPurpose");
const addVisitorBtn = document.getElementById("addVisitorBtn");
const visitorTableBody = document.getElementById("visitorTableBody");

// Save visitors to Local Storage
function saveVisitors() {
    const visitors = [];

    visitorTableBody.querySelectorAll("tr").forEach(row => {
        visitors.push({
            name: row.cells[0].textContent,
            flat: row.cells[1].textContent,
            purpose: row.cells[2].textContent
        });
    });

    localStorage.setItem("visitors", JSON.stringify(visitors));
}

// Create visitor table row
function createVisitorRow(visitor) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = visitor.name;

    const flatCell = document.createElement("td");
    flatCell.textContent = visitor.flat;

    const purposeCell = document.createElement("td");
    purposeCell.textContent = visitor.purpose;

    // Delete button
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "#dc2626";

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this visitor?")) {
            row.remove();
            saveVisitors();

            alert("Visitor deleted successfully!");
        }
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(flatCell);
    row.appendChild(purposeCell);
    row.appendChild(actionCell);

    visitorTableBody.appendChild(row);
}

// Load visitors from Local Storage
function loadVisitors() {
    const savedVisitors = JSON.parse(localStorage.getItem("visitors")) || [];

    visitorTableBody.innerHTML = "";

    savedVisitors.forEach(visitor => {
        createVisitorRow(visitor);
    });
}

// Add Visitor
addVisitorBtn.addEventListener("click", function () {

    const name = visitorName.value.trim();
    const flat = visitorFlat.value.trim();
    const purpose = visitorPurpose.value.trim();

    if (name === "" || flat === "" || purpose === "") {
        alert("Please fill all visitor details.");
        return;
    }

    const visitor = {
        name: name,
        flat: flat,
        purpose: purpose
    };

    createVisitorRow(visitor);

    saveVisitors();

    visitorName.value = "";
    visitorFlat.value = "";
    visitorPurpose.value = "";

    alert("Visitor added successfully!");
});

// Load saved visitors when page opens
loadVisitors();
// Sidebar Active Menu

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Security Console Management

const emergencyType = document.getElementById("emergencyType");
const emergencyFlat = document.getElementById("emergencyFlat");
const emergencyDescription = document.getElementById("emergencyDescription");
const addEmergencyBtn = document.getElementById("addEmergencyBtn");
const emergencyTableBody = document.getElementById("emergencyTableBody");

// Save emergency records
function saveEmergencies() {
    const emergencies = [];

    emergencyTableBody.querySelectorAll("tr").forEach(function (row) {
        emergencies.push({
            type: row.cells[0].textContent,
            flat: row.cells[1].textContent,
            description: row.cells[2].textContent,
            status: row.cells[3].querySelector("select").value
        });
    });

    localStorage.setItem("emergencies", JSON.stringify(emergencies));
}

// Create emergency row
function createEmergencyRow(emergency) {
    const row = document.createElement("tr");

    const typeCell = document.createElement("td");
    typeCell.textContent = emergency.type;

    const flatCell = document.createElement("td");
    flatCell.textContent = emergency.flat;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = emergency.description;

    // Status dropdown
    const statusCell = document.createElement("td");
    const statusSelect = document.createElement("select");

    ["Reported", "Responding", "Resolved"].forEach(function (status) {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        statusSelect.appendChild(option);
    });

    statusSelect.value = emergency.status;

    statusSelect.addEventListener("change", function () {
        saveEmergencies();
    });

    statusCell.appendChild(statusSelect);

    // Delete button
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this emergency?")) {
            row.remove();
            saveEmergencies();
            alert("Emergency record deleted!");
        }
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(typeCell);
    row.appendChild(flatCell);
    row.appendChild(descriptionCell);
    row.appendChild(statusCell);
    row.appendChild(actionCell);

    emergencyTableBody.appendChild(row);
}

// Load saved emergencies
function loadEmergencies() {
    const savedEmergencies = JSON.parse(
        localStorage.getItem("emergencies")
    ) || [];

    emergencyTableBody.innerHTML = "";

    savedEmergencies.forEach(function (emergency) {
        createEmergencyRow(emergency);
    });
}

// Add emergency
addEmergencyBtn.addEventListener("click", function () {

    const type = emergencyType.value;
    const flat = emergencyFlat.value.trim();
    const description = emergencyDescription.value.trim();

    if (type === "" || flat === "" || description === "") {
        alert("Please fill all emergency details.");
        return;
    }

    const emergency = {
        type: type,
        flat: flat,
        description: description,
        status: "Reported"
    };

    createEmergencyRow(emergency);
    saveEmergencies();

    emergencyType.value = "";
    emergencyFlat.value = "";
    emergencyDescription.value = "";

    alert("Emergency reported successfully!");
});

// Load saved records when page opens
loadEmergencies();

// Advertisement Management

const adTitle = document.getElementById("adTitle");
const adType = document.getElementById("adType");
const adFlat = document.getElementById("adFlat");
const adPrice = document.getElementById("adPrice");
const adContact = document.getElementById("adContact");
const adDescription = document.getElementById("adDescription");
const addAdBtn = document.getElementById("addAdBtn");
const advertisementTableBody = document.getElementById("advertisementTableBody");

// Save advertisements
function saveAdvertisements() {
    const advertisements = [];

    advertisementTableBody.querySelectorAll("tr").forEach(function (row) {
        advertisements.push({
            title: row.cells[0].textContent,
            type: row.cells[1].textContent,
            flat: row.cells[2].textContent,
            price: row.cells[3].textContent,
            contact: row.cells[4].textContent,
            status: row.cells[5].querySelector("select").value
        });
    });

    localStorage.setItem("advertisements", JSON.stringify(advertisements));
}

// Create advertisement row
function createAdvertisementRow(ad) {
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = ad.title;

    const typeCell = document.createElement("td");
    typeCell.textContent = ad.type;

    const flatCell = document.createElement("td");
    flatCell.textContent = ad.flat;

    const priceCell = document.createElement("td");
    priceCell.textContent = "₹" + ad.price;

    const contactCell = document.createElement("td");
    contactCell.textContent = ad.contact;

    // Advertisement status
    const statusCell = document.createElement("td");
    const statusSelect = document.createElement("select");

    ["Available", "Booked", "Closed"].forEach(function (status) {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        statusSelect.appendChild(option);
    });

    statusSelect.value = ad.status;

    statusSelect.addEventListener("change", function () {
        saveAdvertisements();
    });

    statusCell.appendChild(statusSelect);

    // Delete button
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this advertisement?")) {
            row.remove();
            saveAdvertisements();
            alert("Advertisement deleted successfully!");
        }
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(titleCell);
    row.appendChild(typeCell);
    row.appendChild(flatCell);
    row.appendChild(priceCell);
    row.appendChild(contactCell);
    row.appendChild(statusCell);
    row.appendChild(actionCell);

    advertisementTableBody.appendChild(row);
}

// Load advertisements
function loadAdvertisements() {
    const savedAds = JSON.parse(
        localStorage.getItem("advertisements")
    ) || [];

    advertisementTableBody.innerHTML = "";

    savedAds.forEach(function (ad) {
        createAdvertisementRow(ad);
    });
}

// Add advertisement
addAdBtn.addEventListener("click", function () {

    const title = adTitle.value.trim();
    const type = adType.value;
    const flat = adFlat.value.trim();
    const price = Number(adPrice.value);
    const contact = adContact.value.trim();
    const description = adDescription.value.trim();

    if (
        title === "" ||
        type === "" ||
        flat === "" ||
        adPrice.value === "" ||
        contact === "" ||
        description === ""
    ) {
        alert("Please fill all advertisement details.");
        return;
    }

    if (price <= 0 || !Number.isFinite(price)) {
        alert("Please enter a valid price.");
        return;
    }

    if (!/^[0-9]{10}$/.test(contact)) {
        alert("Please enter a valid 10-digit contact number.");
        return;
    }

    const ad = {
        title: title,
        type: type,
        flat: flat,
        price: price,
        contact: contact,
        description: description,
        status: "Available"
    };

    createAdvertisementRow(ad);
    saveAdvertisements();

    adTitle.value = "";
    adType.value = "";
    adFlat.value = "";
    adPrice.value = "";
    adContact.value = "";
    adDescription.value = "";

    alert("Advertisement published successfully!");
});

// Load saved advertisements
loadAdvertisements();
