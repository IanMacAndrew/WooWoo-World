import React from "https://esm.sh/react@18.3.1";

interface PriorityEnquiryNotificationProps {
  name: string;
  email: string;
  phone?: string;
  companyName?: string;
  budgetRange?: string;
  category: string;
  contactMethod: string;
  message: string;
  siteName?: string;
}

export const PriorityEnquiryNotification = ({
  name,
  email,
  phone,
  companyName,
  budgetRange,
  category,
  contactMethod,
  message,
  siteName = "WooWoo World",
}: PriorityEnquiryNotificationProps) => {
  const categoryLabels: Record<string, string> = {
    consulting: "Consulting",
    training: "Training",
    funding: "Funding",
  };

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Priority Enquiry Notification</title>
      </head>
      <body style={{
        margin: "0",
        padding: "0",
        backgroundColor: "#ffffff",
        fontFamily: "'Sora', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}>
        <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{ backgroundColor: "#ffffff" }}>
          <tr>
            <td align="center" style={{ padding: "40px 20px" }}>
              <table role="presentation" width="600" cellPadding="0" cellSpacing="0" style={{
                maxWidth: "600px",
                width: "100%",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              }}>
                {/* Header */}
                <tr>
                  <td style={{
                    background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
                    padding: "32px 40px",
                    textAlign: "center" as const,
                  }}>
                    <div style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      color: "#E6A800",
                      textTransform: "uppercase" as const,
                      letterSpacing: "3px",
                      marginBottom: "8px",
                    }}>
                      ⚡ Priority Enquiry
                    </div>
                    <h1 style={{
                      margin: "0",
                      fontSize: "24px",
                      fontWeight: "700",
                      color: "#ffffff",
                    }}>
                      New High-Value Lead
                    </h1>
                  </td>
                </tr>

                {/* Body */}
                <tr>
                  <td style={{ padding: "32px 40px", backgroundColor: "#f8fffe" }}>
                    {/* Contact Info Card */}
                    <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "8px",
                      border: "1px solid #e2e8f0",
                      marginBottom: "24px",
                    }}>
                      <tr>
                        <td style={{ padding: "20px 24px" }}>
                          <div style={{ fontSize: "12px", fontWeight: "700", color: "#0D9488", textTransform: "uppercase" as const, letterSpacing: "1.5px", marginBottom: "12px" }}>
                            Contact Details
                          </div>
                          <div style={{ fontSize: "18px", fontWeight: "700", color: "#1a1a2e", marginBottom: "4px" }}>{name}</div>
                          <div style={{ fontSize: "14px", color: "#4a5568", marginBottom: "2px" }}>
                            ✉️ <a href={`mailto:${email}`} style={{ color: "#0D9488", textDecoration: "none" }}>{email}</a>
                          </div>
                          {phone && (
                            <div style={{ fontSize: "14px", color: "#4a5568", marginBottom: "2px" }}>
                              📞 {phone}
                            </div>
                          )}
                          <div style={{ fontSize: "14px", color: "#4a5568" }}>
                            Preferred: {contactMethod === "phone" ? "Phone" : "Email"}
                          </div>
                        </td>
                      </tr>
                    </table>

                    {/* Details Grid */}
                    <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{ marginBottom: "24px" }}>
                      <tr>
                        <td width="50%" style={{ paddingRight: "8px", verticalAlign: "top" }}>
                          <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "8px",
                            border: "1px solid #e2e8f0",
                          }}>
                            <tr>
                              <td style={{ padding: "16px 20px" }}>
                                <div style={{ fontSize: "11px", fontWeight: "700", color: "#718096", textTransform: "uppercase" as const, letterSpacing: "1px", marginBottom: "4px" }}>Company</div>
                                <div style={{ fontSize: "15px", fontWeight: "600", color: "#1a1a2e" }}>{companyName || "Not specified"}</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td width="50%" style={{ paddingLeft: "8px", verticalAlign: "top" }}>
                          <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "8px",
                            border: "1px solid #e2e8f0",
                          }}>
                            <tr>
                              <td style={{ padding: "16px 20px" }}>
                                <div style={{ fontSize: "11px", fontWeight: "700", color: "#718096", textTransform: "uppercase" as const, letterSpacing: "1px", marginBottom: "4px" }}>Category</div>
                                <div style={{ fontSize: "15px", fontWeight: "600", color: "#1a1a2e" }}>{categoryLabels[category] || category}</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                    {/* Budget Badge */}
                    <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{
                      backgroundColor: "#fffbeb",
                      borderRadius: "8px",
                      border: "1px solid #E6A800",
                      marginBottom: "24px",
                    }}>
                      <tr>
                        <td style={{ padding: "16px 20px", textAlign: "center" as const }}>
                          <div style={{ fontSize: "11px", fontWeight: "700", color: "#92400e", textTransform: "uppercase" as const, letterSpacing: "1px", marginBottom: "4px" }}>Budget Range</div>
                          <div style={{ fontSize: "20px", fontWeight: "700", color: "#92400e" }}>{budgetRange || "Not specified"}</div>
                          <div style={{ fontSize: "12px", color: "#b45309", marginTop: "2px" }}>Multinational Company</div>
                        </td>
                      </tr>
                    </table>

                    {/* Message */}
                    <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "8px",
                      border: "1px solid #e2e8f0",
                    }}>
                      <tr>
                        <td style={{ padding: "20px 24px" }}>
                          <div style={{ fontSize: "12px", fontWeight: "700", color: "#0D9488", textTransform: "uppercase" as const, letterSpacing: "1.5px", marginBottom: "12px" }}>
                            Their Message
                          </div>
                          <div style={{
                            fontSize: "14px",
                            lineHeight: "1.6",
                            color: "#2d3748",
                            whiteSpace: "pre-wrap" as const,
                          }}>
                            {message}
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Footer */}
                <tr>
                  <td style={{
                    padding: "20px 40px",
                    backgroundColor: "#f1f5f9",
                    textAlign: "center" as const,
                    borderTop: "1px solid #e2e8f0",
                  }}>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                      This is an automated notification from {siteName}.
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  );
};

export default PriorityEnquiryNotification;
