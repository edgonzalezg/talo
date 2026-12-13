import { Document, Page, pdf, StyleSheet, Text, View } from "@react-pdf/renderer";
import { formatDate, formatMoney } from "@/shared/lib/format";
import type { Tenant } from "@/shared/tenancy/tenants";
import { getTotal } from "../model/invoice";
import type { Invoice } from "../model/types";

const styles = StyleSheet.create({
  page: { padding: 56, fontSize: 10, color: "#171717", lineHeight: 1.5 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  title: { fontSize: 22, fontFamily: "Helvetica-Bold", lineHeight: 1.2 },
  quiet: { color: "#595959" },
  section: { marginTop: 36 },
  line: { paddingVertical: 8, borderBottom: "1 solid #e5e5e5" },
  head: { paddingBottom: 6, borderBottom: "1 solid #171717", color: "#595959" },
  description: { width: "52%" },
  number: { width: "16%", textAlign: "right" },
  total: { fontSize: 18, fontFamily: "Helvetica-Bold" },
});

interface InvoiceDocumentProps {
  invoice: Invoice;
  /** Company that sends the invoice. */
  sender: Pick<Tenant, "name" | "billingEmail">;
}

/** Printable version of an invoice. */
function InvoiceDocument({ invoice, sender }: InvoiceDocumentProps) {
  return (
    <Document title={`Invoice ${invoice.id}`} author={sender.name}>
      <Page size="A4" style={styles.page}>
        <View style={styles.row}>
          <View>
            <Text style={styles.title}>Invoice</Text>
            <Text style={styles.quiet}>{invoice.id}</Text>
          </View>
          <View style={{ textAlign: "right" }}>
            <Text>{sender.name}</Text>
            <Text style={styles.quiet}>{sender.billingEmail}</Text>
          </View>
        </View>
        <View style={[styles.row, styles.section]}>
          <View>
            <Text style={styles.quiet}>Billed to</Text>
            <Text>{invoice.customer}</Text>
            <Text style={styles.quiet}>{invoice.email}</Text>
          </View>
          <View>
            <Text style={styles.quiet}>Issued</Text>
            <Text>{formatDate(invoice.issued)}</Text>
          </View>
          <View>
            <Text style={styles.quiet}>Due</Text>
            <Text>{formatDate(invoice.due)}</Text>
          </View>
        </View>
        <View style={[styles.row, styles.head, styles.section]}>
          <Text style={styles.description}>Description</Text>
          <Text style={styles.number}>Qty</Text>
          <Text style={styles.number}>Rate</Text>
          <Text style={styles.number}>Amount</Text>
        </View>
        {invoice.items.map((item, index) => (
          <View key={index} style={[styles.row, styles.line]} wrap={false}>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.number}>{item.quantity}</Text>
            <Text style={styles.number}>{formatMoney(item.rate)}</Text>
            <Text style={styles.number}>
              {formatMoney(item.quantity * item.rate)}
            </Text>
          </View>
        ))}
        <View style={[styles.row, { marginTop: 16, alignItems: "center" }]}>
          <Text>Total due</Text>
          <Text style={styles.total}>{formatMoney(getTotal(invoice.items))}</Text>
        </View>
        {invoice.notes && (
          <Text style={[styles.quiet, styles.section]}>{invoice.notes}</Text>
        )}
      </Page>
    </Document>
  );
}

/** Renders an invoice as a PDF file. */
export function renderInvoicePdf(props: InvoiceDocumentProps) {
  return pdf(<InvoiceDocument {...props} />).toBlob();
}
