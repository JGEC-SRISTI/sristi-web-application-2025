// Test script for the team events API
console.log("Testing Team Events API...");

// Test team ID - replace with actual team ID from your database
const TEST_TEAM_ID = "019a1730-cd9e-7cf9-9505-df1a8e1e34eb"; // Use the team ID from the logs
const API_BASE = "http://localhost:3000/api";

async function testAPI() {
	try {
		console.log(`\n🔍 Testing GET /api/teams/${TEST_TEAM_ID}/events`);

		const response = await fetch(`${API_BASE}/teams/${TEST_TEAM_ID}/events`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});

		console.log(`Response Status: ${response.status}`);
		console.log(`Response OK: ${response.ok}`);

		if (response.ok) {
			const data = await response.json();
			console.log("\n✅ Response Data:");
			console.log(`Success: ${data.success}`);
			console.log(`Events Count: ${data.data?.length || 0}`);

			if (data.meta) {
				console.log("\n📊 Meta Information:");
				console.log(`Team: ${data.meta.team?.name} (${data.meta.team?.members} members)`);
				console.log(`Total Events: ${data.meta.stats?.totalEvents}`);
				console.log(`Team Events: ${data.meta.stats?.teamEvents}`);
				console.log(`Eligible Events: ${data.meta.stats?.eligibleEvents}`);
				console.log(`Registered Events: ${data.meta.stats?.registeredEvents}`);
			}

			if (data.data && data.data.length > 0) {
				console.log("\n📋 First Event Sample:");
				const firstEvent = data.data[0];
				console.log(`- Title: ${firstEvent.title}`);
				console.log(`- Team Category: ${firstEvent.team_category}`);
				console.log(`- Team Size: ${firstEvent.team_size}`);
				console.log(`- Can Register: ${firstEvent.team_eligibility?.can_register}`);
				console.log(
					`- Eligibility Reason: ${firstEvent.team_eligibility?.eligibility_reason}`
				);
				console.log(`- Is Registered: ${firstEvent.is_registered}`);
			}
		} else {
			const errorData = await response.text();
			console.log(`❌ Error Response: ${errorData}`);
		}
	} catch (error) {
		console.error("❌ Test Error:", error);
	}
}

testAPI();
