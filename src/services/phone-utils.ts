/**
 * Ethiopian phone number utilities ported from Flutter lib/utils/phone_utils.dart
 * Handles mobile normalization to 9 digits starting with 9 or 7, display formatting, and E.164.
 */
export class PhoneUtils {
  /**
   * Extract digits only, normalized to Ethiopian mobile (9 digits starting with 9 or 7).
   */
  static cleanLocal(input: string): string {
    let digits = input.replace(/\D/g, '');

    // +2519... or 2519...
    if (digits.startsWith('251') && digits.length > 3) {
      digits = digits.substring(3);
    }
    // 09xxxxxxxx or 07xxxxxxxx
    if (digits.startsWith('0') && digits.length > 1) {
      digits = digits.substring(1);
    }
    // Keep at most 9 national digits
    if (digits.length > 9) {
      digits = digits.substring(0, 9);
    }
    return digits;
  }

  /**
   * Display format: "91 234 5678"
   */
  static formatDisplay(input: string): string {
    const d = PhoneUtils.cleanLocal(input);
    let formatted = '';
    for (let i = 0; i < d.length; i++) {
      if (i === 2 || i === 5) {
        formatted += ' ';
      }
      formatted += d[i];
    }
    return formatted;
  }

  /**
   * E.164 format for AfroMessage SMS: "+2519xxxxxxxx"
   */
  static toE164(input: string): string {
    const local = PhoneUtils.cleanLocal(input);
    if (!local) return '';
    return `+251${local}`;
  }

  static isValidEthiopiaMobile(input: string): boolean {
    const local = PhoneUtils.cleanLocal(input);
    return local.length === 9 && (local.startsWith('9') || local.startsWith('7'));
  }

  static validate(value?: string): string | null {
    if (!value || !value.trim()) {
      return 'Enter your phone number';
    }
    if (!PhoneUtils.isValidEthiopiaMobile(value)) {
      return 'Use a valid number like 9xx xxx xxxx';
    }
    return null;
  }
}
