export interface EmailParams {
	firstname?: string;
	lastname?: string;
	dashboardLink?: string;
}

export interface ReceiptEmailParams extends EmailParams {
	eventName?: string;
	amount?: number | string;
	orderId?: string;
	paymentId?: string;
	purchaseDate?: string;
	eventLink?: string;
}

export function renderEmailTemplate(templateName: string, params?: EmailParams) {
	const sharedStyles = {
		mainContainer: `
      font-family: 'Courier New', monospace;
      max-width: 600px;
      margin: 0 auto;
      background-color: #000000;
      border-radius: 0px;
      overflow: hidden;
      border: 1px solid #00ff41;
      box-shadow: 0 0 15px rgba(0, 255, 65, 0.3);
    `,
		header: `
      background: linear-gradient(135deg, #001100 0%, #003300 100%);
      color: #00ff41;
      text-align: center;
      padding: 30px 20px;
      border-bottom: 2px solid #00ff41;
      position: relative;
      overflow: hidden;
    `,
		body: `
      padding: 30px 20px;
      color: #e0ffe0;
      line-height: 1.6;
      background-color: #000000;
      position: relative;
    `,
		button: `
      display: inline-block;
      background: transparent;
      color: #00ff41;
      text-decoration: none;
      padding: 12px 24px;
      border: 2px solid #00ff41;
      border-radius: 0px;
      font-weight: bold;
      font-family: 'Courier New', monospace;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: all 0.3s ease;
      box-shadow: 0 0 10px rgba(0, 255, 65, 0.3);
    `,
		footer: `
      background-color: #001100;
      text-align: center;
      padding: 15px;
      font-size: 13px;
      color: #008028;
      border-top: 1px solid #00ff41;
    `,
		matrixText: `
      color: #00ff41;
      text-shadow: 0 0 5px #00ff41;
    `,
		highlight: `
      color: #ffffff;
      font-weight: bold;
    `,
		terminalText: `
      color: #00ff41;
      font-weight: bold;
      font-size: 13px;
    `,
	};

	const getDisplayName = (params?: EmailParams): string => {
		if (!params) return "User";

		const { firstname, lastname } = params;
		if (firstname && lastname) return `${firstname} ${lastname}`;
		if (firstname) return firstname;
		if (lastname) return lastname;

		return "User";
	};

	const matrixRain = `01010011 01010010 01001001 01010011 01010100 01001001`;

	const templates: Record<string, () => string> = {
		registerConfirmation: () => `
      <div style="${sharedStyles.mainContainer}">
        <!-- Header with Matrix theme -->
        <div style="${sharedStyles.header}">
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0.1; font-size: 8px; color: #00ff41; line-height: 1.2; pointer-events: none;">
            ${matrixRain.repeat(10)}
          </div>
          <h1 style="margin: 0; font-size: 28px; text-transform: uppercase; letter-spacing: 3px; ${sharedStyles.matrixText}">
            SYSTEM ACCESS GRANTED
          </h1>
          <p style="margin: 10px 0 0 0; font-size: 14px; letter-spacing: 2px;">
            SRISTI ${new Date().getFullYear()} MATRIX INITIATED
          </p>
        </div>

        <!-- Body -->
        <div style="${sharedStyles.body}">
          <div style="border-left: 3px solid #00ff41; padding-left: 15px; margin-bottom: 25px;">
            <p style="margin: 0; ${sharedStyles.matrixText}">> USER_IDENTIFIED: ${getDisplayName(params)}</p>
            <p style="margin: 5px 0 0 0; ${sharedStyles.matrixText}">> STATUS: REGISTRATION_CONFIRMED</p>
            <p style="margin: 5px 0 0 0; ${sharedStyles.matrixText}">> ACCESS_LEVEL: PARTICIPANT</p>
          </div>

          <p style="${sharedStyles.matrixText}">
            <span style="${sharedStyles.highlight}">${getDisplayName(params)}</span>, your access to the SRISTI ${new Date().getFullYear()} system has been verified and approved.
          </p>

          <p style="${sharedStyles.matrixText}">
            Welcome to the mainframe. You are now connected to the largest techno-managemnet fest of 
            <span style="${sharedStyles.highlight}"> North Bengal</span>.
          </p>

          <p style="${sharedStyles.matrixText}">
            Prepare to dive into the digital realm where innovation meets reality. Your journey through workshops, competitions, and technological marvels begins now.
          </p>

          ${
				params?.dashboardLink
					? `
                <div style="text-align: center; margin: 35px 0;">
                  <p style="margin-bottom: 15px; font-size: 12px; color: #008028;">> INITIATE_CONNECTION:</p>
                  <a href="${params.dashboardLink}" 
                     style="${sharedStyles.button}"
                     onmouseover="this.style.backgroundColor='#00ff41'; this.style.color='#000000'; this.style.boxShadow='0 0 20px rgba(0, 255, 65, 0.7)';"
                     onmouseout="this.style.backgroundColor='transparent'; this.style.color='#00ff41'; this.style.boxShadow='0 0 10px rgba(0, 255, 65, 0.3)';">
                    ACCESS DASHBOARD
                  </a>
                </div>
              `
					: ""
			}

           <div style="background: #001a00; padding: 15px; margin: 25px 0; border: 1px solid #003300;">
            <p style="margin: 0; font-size: 13px; color: #00aa33; text-align: center; ${sharedStyles.terminalText}">
              > SYSTEM_MESSAGE: Stay connected for further instructions and system updates.
            </p>
          </div>

          <p style="${sharedStyles.matrixText}">
            The system awaits your presence.<br/>
            <span style="${sharedStyles.highlight}">- SRISTI Core System</span>
          </p>
        </div>

        <!-- Footer -->
        <div style="${sharedStyles.footer}">
          <p style="margin: 0; letter-spacing: 1px;">
            > SYSTEM: <span style="color: #00ff41; text-decoration: none; font-weight: bold;">SRISTI ${new Date().getFullYear()} MATRIX<br/></span>
            > LOCATION: <span style="color: #00ff41; text-decoration: none; font-weight: bold;">JALPAIGURI GOVERNMENT ENGINEERING COLLEGE<br/></span>
            > CONNECT: 
            <a href="https://instagram.com/sristi.jgec" style="color: #00ff41; text-decoration: none; font-weight: bold;">INSTAGRAM</a> 
            • 
            <a href="https://www.sristi.tech/" style="color: #00ff41; text-decoration: none; font-weight: bold;">MAINFRAME</a>
          </p>
          <p style="margin: 10px 0 0 0; font-size: 11px; color: #004d1a;">
            © ${new Date().getFullYear()} SRISTI MATRIX | ALL SYSTEMS OPERATIONAL
          </p>
        </div>
      </div>
    `,
		receipt: () => {
			const p = params as ReceiptEmailParams | undefined;
			const purchaser = getDisplayName(p);
			const purchaseDate = p?.purchaseDate ?? new Date().toLocaleString();
			return `
      <div style="${sharedStyles.mainContainer}">
        <div style="${sharedStyles.header}">
          <h1 style="margin: 0; font-size: 24px; ${sharedStyles.matrixText}">RECEIPT</h1>
          <p style="margin: 8px 0 0 0; color: #00ff41;">Thank you for your purchase</p>
        </div>

        <div style="${sharedStyles.body}">
          <p style="${sharedStyles.matrixText}">Hello <span style="${sharedStyles.highlight}">${purchaser}</span>,</p>
          <p style="${sharedStyles.matrixText}">This email confirms your payment for the following:</p>

          <div style="background: #001a00; padding: 15px; margin: 10px 0; border: 1px solid #003300;">
            <p style="margin: 6px 0; ${sharedStyles.matrixText}"><strong>Event:</strong> <span style="${sharedStyles.highlight}">${p?.eventName ?? "Event"}</span></p>
            <p style="margin: 6px 0; ${sharedStyles.matrixText}"><strong>Amount:</strong> <span style="${sharedStyles.highlight}">₹${p?.amount ?? "0"}</span></p>
            <p style="margin: 6px 0; ${sharedStyles.matrixText}"><strong>Order ID:</strong> <span style="${sharedStyles.terminalText}">${p?.orderId ?? "-"}</span></p>
            <p style="margin: 6px 0; ${sharedStyles.matrixText}"><strong>Payment ID:</strong> <span style="${sharedStyles.terminalText}">${p?.paymentId ?? "-"}</span></p>
            <p style="margin: 6px 0; ${sharedStyles.matrixText}"><strong>Date:</strong> <span style="${sharedStyles.terminalText}">${purchaseDate}</span></p>
          </div>

          ${
				p?.eventLink
					? `
            <div style="text-align:center; margin: 20px 0;">
              <a href="${p.eventLink}" style="${sharedStyles.button}">View Event</a>
            </div>
          `
					: ""
			}

          <p style="${sharedStyles.matrixText}">If you have any questions, reply to this email or visit your dashboard.</p>
        </div>

        <div style="${sharedStyles.footer}">
          <p style="margin: 0; color: #008028;">© ${new Date().getFullYear()} SRISTI</p>
        </div>
      </div>
    `;
		},
	};

	const renderFn = templates[templateName];
	if (!renderFn) throw new Error(`Unknown email template: ${templateName}`);

	return renderFn();
}
