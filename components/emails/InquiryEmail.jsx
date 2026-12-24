import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

export default function InquiryEmail({
  name = "Client",
  email = "client@example.com",
  phone = "",
  business = "",
  location = "",
  website = "",
  projectType = "Web Design & Development",
  budget = "",
  timeline = "",
  message = "",
  sentAt = "",
}) {
  const digits = String(phone || "").replace(/\D/g, "");
  const whatsappUrl =
    digits.length >= 8
      ? `https://wa.me/${digits}?text=${encodeURIComponent(
          `Hi ${name}, thanks for reaching out via ByMohammadTahir regarding "${projectType}".`
        )}`
      : "";

  const replyHref = `mailto:${email}?subject=${encodeURIComponent(
    `Re: ${projectType} — ByMohammadTahir`
  )}`;

  return (
    <Html lang="en">
      <Head />
      <Preview>{`New inquiry from ${name}${budget ? ` (${budget})` : ""}`}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* Top Brand Bar */}
          <Section style={styles.header}>
            <Row>
              <Column align="left" style={{ verticalAlign: "middle" }}>
                <table cellPadding="0" cellSpacing="0" role="presentation">
                  <tr>
                    <td style={styles.badge}>MT</td>
                    <td style={styles.brandText}>ByMohammadTahir</td>
                  </tr>
                </table>
              </Column>
              <Column align="right" style={{ verticalAlign: "middle" }}>
                <Text style={styles.statusText}>
                  <span style={styles.statusDot} />
                  New Inquiry
                </Text>
              </Column>
            </Row>
          </Section>

          {/* Hero Title */}
          <Section style={styles.hero}>
            <Text style={styles.eyebrow}>01 &mdash; Project Inquiry</Text>
            <Heading as="h1" style={styles.heading}>
              New project inquiry{" "}
              <span style={styles.headingMuted}>from {name}.</span>
            </Heading>
          </Section>

          {/* Ruled Details */}
          <Section style={styles.detailsWrap}>
            <Hr style={styles.ruleTop} />
            <DetailRow label="Client" value={name} bold />
            <Hr style={styles.rule} />
            <DetailRow
              label="Email"
              value={
                <Link href={`mailto:${email}`} style={styles.accentLink}>
                  {email}
                </Link>
              }
            />
            {phone ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow label="Phone / WA" value={phone} />
              </>
            ) : null}
            {business ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow label="Business" value={business} />
              </>
            ) : null}
            {location ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow label="Location" value={location} />
              </>
            ) : null}
            {website ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow
                  label="Website"
                  value={
                    <Link href={website} style={styles.accentLink}>
                      {website}
                    </Link>
                  }
                />
              </>
            ) : null}
            <Hr style={styles.rule} />
            <DetailRow
              label="Support Needed"
              value={<span style={styles.pill}>{projectType}</span>}
            />
            {budget ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow label="Budget Range" value={budget} bold />
              </>
            ) : null}
            {timeline ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow label="Start Date" value={timeline} />
              </>
            ) : null}
            {sentAt ? (
              <>
                <Hr style={styles.rule} />
                <DetailRow label="Received" value={`${sentAt} IST`} mono />
              </>
            ) : null}
            <Hr style={styles.ruleTop} />
          </Section>

          {/* Message Box */}
          <Section style={styles.messageSection}>
            <Text style={styles.label}>About the project</Text>
            <Section style={styles.messageBox}>
              <Text style={styles.messageText}>{message}</Text>
            </Section>
          </Section>

          {/* Actions */}
          <Section style={styles.actionsSection}>
            <Row>
              <Column style={{ width: "auto", paddingRight: "10px" }}>
                <Button href={replyHref} style={styles.primaryBtn}>
                  Reply to {name} &rarr;
                </Button>
              </Column>
              {whatsappUrl ? (
                <Column style={{ width: "auto" }}>
                  <Button href={whatsappUrl} style={styles.secondaryBtn}>
                    WhatsApp
                  </Button>
                </Column>
              ) : null}
            </Row>
          </Section>

          {/* Dark Editorial Footer */}
          <Section style={styles.footer}>
            <Row>
              <Column align="left">
                <Text style={styles.footerBrand}>ByMohammadTahir</Text>
              </Column>
              <Column align="right">
                <Text style={styles.footerMeta}>
                  Surat, India &middot; Project Inquiry
                </Text>
              </Column>
            </Row>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

function DetailRow({ label, value, bold = false, mono = false }) {
  return (
    <Row style={{ padding: "11px 0" }}>
      <Column style={{ width: "36%", verticalAlign: "top" }}>
        <Text style={styles.rowLabel}>{label}</Text>
      </Column>
      <Column style={{ width: "64%", verticalAlign: "top" }}>
        <Text
          style={{
            ...styles.rowValue,
            fontWeight: bold ? 600 : 400,
            fontFamily: mono
              ? "ui-monospace, SFMono-Regular, Menlo, monospace"
              : undefined,
            fontSize: mono ? "12px" : "14px",
            color: mono ? "#46433d" : "#111110",
          }}
        >
          {value}
        </Text>
      </Column>
    </Row>
  );
}

const styles = {
  body: {
    margin: 0,
    padding: "32px 16px",
    backgroundColor: "#f6f4ee",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    color: "#111110",
  },
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#fffdf9",
    border: "1px solid #e2dcd0",
    borderRadius: "18px",
    overflow: "hidden",
  },
  header: {
    padding: "22px 28px",
    borderBottom: "1px solid #e2dcd0",
  },
  badge: {
    width: "32px",
    height: "32px",
    borderRadius: "999px",
    backgroundColor: "#111110",
    color: "#f6f4ee",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: "32px",
  },
  brandText: {
    paddingLeft: "10px",
    fontSize: "15px",
    fontWeight: "700",
    letterSpacing: "-0.02em",
    color: "#111110",
  },
  statusText: {
    margin: 0,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#76726a",
  },
  statusDot: {
    display: "inline-block",
    width: "7px",
    height: "7px",
    borderRadius: "999px",
    backgroundColor: "#16a34a",
    marginRight: "6px",
    verticalAlign: "middle",
  },
  hero: {
    padding: "28px 28px 18px",
  },
  eyebrow: {
    margin: "0 0 10px",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "#e04f1f",
  },
  heading: {
    margin: 0,
    fontSize: "26px",
    lineHeight: "1.15",
    letterSpacing: "-0.03em",
    fontWeight: "600",
    color: "#111110",
  },
  headingMuted: {
    fontWeight: "400",
    color: "#76726a",
  },
  detailsWrap: {
    padding: "4px 28px 18px",
  },
  ruleTop: {
    borderColor: "#e2dcd0",
    margin: 0,
  },
  rule: {
    borderColor: "#ece8de",
    margin: 0,
  },
  rowLabel: {
    margin: 0,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#76726a",
  },
  rowValue: {
    margin: 0,
    fontSize: "14px",
    color: "#111110",
  },
  accentLink: {
    color: "#e04f1f",
    textDecoration: "none",
    fontWeight: "500",
  },
  pill: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    backgroundColor: "#fae7df",
    color: "#e04f1f",
    fontSize: "12px",
    fontWeight: "600",
  },
  messageSection: {
    padding: "0 28px 22px",
  },
  label: {
    margin: "0 0 8px",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#76726a",
  },
  messageBox: {
    backgroundColor: "#f6f4ee",
    border: "1px solid #e2dcd0",
    borderRadius: "12px",
    padding: "16px 18px",
  },
  messageText: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.65",
    color: "#111110",
    whiteSpace: "pre-line",
  },
  actionsSection: {
    padding: "0 28px 28px",
  },
  primaryBtn: {
    display: "inline-block",
    padding: "11px 22px",
    borderRadius: "999px",
    backgroundColor: "#111110",
    color: "#f6f4ee",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
  },
  secondaryBtn: {
    display: "inline-block",
    padding: "10px 20px",
    borderRadius: "999px",
    border: "1px solid #c8c0b0",
    backgroundColor: "#fffdf9",
    color: "#111110",
    fontSize: "13px",
    fontWeight: "500",
    textDecoration: "none",
  },
  footer: {
    backgroundColor: "#0e0e0d",
    padding: "20px 28px",
  },
  footerBrand: {
    margin: 0,
    fontSize: "13px",
    fontWeight: "600",
    color: "#f5f2eb",
  },
  footerMeta: {
    margin: 0,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "11px",
    color: "#908b81",
  },
};
