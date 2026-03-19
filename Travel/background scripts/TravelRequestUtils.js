// Write your scripts here to run (JavaScript executed on server)

var TravelRequestUtils = Class.create();
TravelRequestUtils.prototype = {
    initialize: function() {},

    /**
     * Get open travel requests from ServiceNow via REST API using OAuth
     * @returns {Object} REST API response object
     */
    getOpenTravelRequests: function() {
        // Replace 'YOUR_OAUTH_PROFILE' with your OAuth profile name
        var client = new sn_ws.RESTMessageV2();
        client.setHttpMethod('GET');
        client.setEndpoint('https://INSTANCE.service-now.com/api/now/table/x_your_scope_travel_request?sysparm_query=state=open');
        client.setAuthenticationProfile('oauth2', 'YOUR_OAUTH_PROFILE');

        var response = client.execute();
        var responseBody = response.getBody();
        var httpStatus = response.getStatusCode();

        // Optionally parse and return JSON
        try {
            return {
                status: httpStatus,
                data: JSON.parse(responseBody)
            };
        } catch (e) {
            return {
                status: httpStatus,
                error: 'Failed to parse response',
                raw: responseBody
            };
        }
    },

    type: 'TravelRequestUtils'
};