const cds = require('@sap/cds');

/**
 * 
 * @On(event = { "READ" }, entity = "RiskManagementService.A_BusinessPartner")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 * @param {Function} next - Callback function to the next handler
*/
module.exports = async function (request, next) {

	const bpS4Hana = await cds.connect.to('BusinessPartnerA2X');
	const { A_BusinessPartner } = cds.entities('BusinessPartnerA2X');
	const { limit, one } = request.query.SELECT;
	const query = SELECT.from(A_BusinessPartner).limit(limit);
	if (one) {
		// support for single entity read
		query.where({ ID: req.data.ID });
	}
	let result = await bpS4Hana.run(query);
	result.$count = 1000
	console.log("after result", result);
	return next();
}