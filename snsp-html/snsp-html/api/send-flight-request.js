// API endpoint for sending flight request emails
const { sendEmail } = require('../utils/replitmail.js');

async function handleFlightRequest(req, res) {
  try {
    // Parse the request body
    const flightData = req.body;
    
    // Validate required fields
    if (!flightData.passengerName || !flightData.passengerEmail || !flightData.departure || !flightData.destination) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Prepare email content
    const subject = `Flight Search Request from ${flightData.passengerName}`;
    const emailText = `New Flight Search Request:

Passenger Details:
- Name: ${flightData.passengerName}
- Email: ${flightData.passengerEmail}
- Phone: ${flightData.passengerPhone || 'Not provided'}

Flight Details:
- From: ${flightData.departure}
- To: ${flightData.destination}
- Departure Date: ${flightData.departureDate}
- Return Date: ${flightData.returnDate || 'One Way'}
- Passengers: ${flightData.adults || 1} Adults, ${flightData.children || 0} Children, ${flightData.infants || 0} Infants
- Class: ${flightData.travelClass || 'Economy'}

Please contact the customer with flight options and pricing.

Request submitted at: ${new Date().toLocaleString()}`;

    // Send email to the specified Gmail address
    const emailResult = await sendEmail({
      to: 'samueloluwasegungodwin@gmail.com',
      subject: subject,
      text: emailText
    });

    res.json({ 
      success: true, 
      message: 'Flight request sent successfully',
      emailId: emailResult.messageId 
    });

  } catch (error) {
    console.error('Error sending flight request email:', error);
    res.status(500).json({ 
      error: 'Failed to send flight request',
      details: error.message 
    });
  }
}

module.exports = handleFlightRequest;