import { StyleSheet, Font } from '@react-pdf/renderer';
import path from 'path';

// Diaeta brand colors
export const COLORS = {
  primary: '#8cc63f',     // Diaeta green
  secondary: '#0096c9',   // Diaeta blue
  text: '#333333',        // Dark gray for body text
  textLight: '#666666',   // Light gray for secondary text
  border: '#e0e0e0',      // Light border
  background: '#ffffff',  // White background
  highlight: '#f5f5f5',   // Light gray highlight
} as const;

// Absolute path to public/ for server-side PDF rendering
const publicDir = path.join(process.cwd(), 'public');

// Register Inter font family
// Using try/catch to allow fallback to Helvetica if fonts fail to load
try {
  Font.register({
    family: 'Inter',
    fonts: [
      { src: path.join(publicDir, 'fonts', 'Inter-Regular.ttf'), fontWeight: 400 },
      { src: path.join(publicDir, 'fonts', 'Inter-SemiBold.ttf'), fontWeight: 600 },
      { src: path.join(publicDir, 'fonts', 'Inter-Bold.ttf'), fontWeight: 700 },
    ],
  });
} catch (error) {
  console.warn('Failed to register Inter fonts, falling back to Helvetica:', error);
}

// Absolute path to logo for server-side PDF rendering
export const LOGO_PATH = path.join(publicDir, 'logo-diaeta.png');

// PDF StyleSheet
export const styles = StyleSheet.create({
  // Page layout
  page: {
    fontFamily: 'Inter',
    fontSize: 10,
    paddingTop: 40,
    paddingBottom: 60,
    paddingHorizontal: 40,
    color: COLORS.text,
    backgroundColor: COLORS.background,
  },

  // Header styles
  header: {
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
    borderBottomStyle: 'solid',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 24,
  },
  headerText: {
    fontSize: 9,
    color: COLORS.textLight,
    textAlign: 'right',
  },

  // Report title
  reportTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: COLORS.secondary,
    marginBottom: 20,
    marginTop: 10,
    textAlign: 'center',
  },

  // Section styles
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: COLORS.secondary,
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  sectionContent: {
    paddingLeft: 5,
  },

  // Data row styles (label: value pairs)
  dataRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  dataLabel: {
    width: '45%',
    fontSize: 9,
    color: COLORS.textLight,
  },
  dataValue: {
    width: '55%',
    fontSize: 10,
    fontWeight: 600,
    color: COLORS.text,
  },

  // Highlight box (for important metrics)
  highlightBox: {
    backgroundColor: COLORS.highlight,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    borderLeftStyle: 'solid',
    padding: 10,
    marginVertical: 8,
  },
  highlightLabel: {
    fontSize: 8,
    color: COLORS.textLight,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  highlightValue: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text,
  },
  highlightUnit: {
    fontSize: 10,
    fontWeight: 400,
    color: COLORS.textLight,
    marginLeft: 3,
  },

  // List styles
  listItem: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  bullet: {
    width: 15,
    fontSize: 9,
    color: COLORS.primary,
  },
  listItemText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.4,
  },

  // Disclaimer styles
  disclaimer: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    borderTopStyle: 'solid',
  },
  disclaimerTitle: {
    fontSize: 8,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  disclaimerText: {
    fontSize: 7,
    color: COLORS.textLight,
    lineHeight: 1.4,
  },

  // Footer styles
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    borderTopStyle: 'solid',
  },
  footerText: {
    fontSize: 8,
    color: COLORS.textLight,
  },
  footerWebsite: {
    fontSize: 8,
    color: COLORS.secondary,
    fontWeight: 600,
  },
  pageNumber: {
    fontSize: 8,
    color: COLORS.textLight,
  },
});
