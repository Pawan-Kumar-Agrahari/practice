const API_URL = "http://localhost:8000/api/v1/patients";

async function testAPI() {
    console.log("Starting API Tests...\n");
    let patientId;

    try {
        // 1. Create Patient
        console.log("1. Testing POST /patients");
        const createRes = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                fullName: "Alice Smith",
                email: `alice.${Date.now()}@test.com`,
                phoneNumber: "9876543210",
                age: 30,
                gender: "Female",
                disease: "Migraine",
                doctorAssigned: "Dr. House"
            })
        });
        const createData = await createRes.json();
        console.log("Response:", createData.success ? "Success" : "Failed", "-", createData.message);
        if (createData.success && createData.data._id) {
            patientId = createData.data._id;
        }

        // 2. Get All Patients
        console.log("\n2. Testing GET /patients");
        const getAllRes = await fetch(API_URL);
        const getAllData = await getAllRes.json();
        console.log("Response:", getAllData.success ? "Success" : "Failed", "-", `Found ${getAllData.data?.length || 0} patients`);

        // 3. Search Patients
        console.log("\n3. Testing GET /patients/search?name=Alice");
        const searchRes = await fetch(`${API_URL}/search?name=Alice`);
        const searchData = await searchRes.json();
        console.log("Response:", searchData.success ? "Success" : "Failed", "-", `Found ${searchData.data?.length || 0} matching search`);

        if (patientId) {
            // 4. Get Patient by ID
            console.log(`\n4. Testing GET /patients/${patientId}`);
            const getByIdRes = await fetch(`${API_URL}/${patientId}`);
            const getByIdData = await getByIdRes.json();
            console.log("Response:", getByIdData.success ? "Success" : "Failed", "-", getByIdData.data?.fullName);

            // 5. Update Patient
            console.log(`\n5. Testing PUT /patients/${patientId}`);
            const updateRes = await fetch(`${API_URL}/${patientId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ roomNumber: "101A", status: "Discharged" })
            });
            const updateData = await updateRes.json();
            console.log("Response:", updateData.success ? "Success" : "Failed", "-", "Status updated to", updateData.data?.status);

            // 6. Delete Patient
            console.log(`\n6. Testing DELETE /patients/${patientId}`);
            const deleteRes = await fetch(`${API_URL}/${patientId}`, { method: "DELETE" });
            const deleteData = await deleteRes.json();
            console.log("Response:", deleteData.success ? "Success" : "Failed", "-", deleteData.message);
        }

    } catch (error) {
        console.error("Test execution failed:", error.message);
    }
}

testAPI();
