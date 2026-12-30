/**
 * 2026 Quebec & Canadian Financial / Regulatory Constants & Helpers
 * Shared across all AI Ventures calculators & templates.
 */
(function (global) {
  const QUEBEC_RULES_2026 = {
    TAX: {
      GST_RATE: 0.05,
      QST_RATE: 0.09975,
      COMBINED_RATE: 0.14975,
      SMALL_SUPPLIER_THRESHOLD: 30000
    },
    MORTGAGE: {
      /**
       * Canadian fixed-rate mortgages compound semi-annually by law.
       * Variable-rate mortgages typically compound monthly.
       */
      effectiveMonthlyRate(annualRatePercent, isFixed = true) {
        const r = Number(annualRatePercent) / 100;
        if (r <= 0) return 0;
        if (isFixed) {
          return Math.pow(1 + r / 2, 1 / 6) - 1;
        }
        return r / 12;
      },
      monthlyPayment(principal, annualRatePercent, years, isFixed = true) {
        const P = Number(principal);
        const n = Number(years) * 12;
        if (P <= 0 || n <= 0) return 0;
        const i = this.effectiveMonthlyRate(annualRatePercent, isFixed);
        if (i === 0) return P / n;
        return (P * (i * Math.pow(1 + i, n))) / (Math.pow(1 + i, n) - 1);
      }
    },
    WELCOME_TAX_2026: {
      FIRST_TIME_BUYER_CREDIT: 5875,
      // Standard 2026 Quebec provincial indexed brackets
      STANDARD_BRACKETS: [
        { upTo: 61500, rate: 0.005 },
        { upTo: 307800, rate: 0.01 },
        { upTo: Infinity, rate: 0.015 }
      ],
      // Montreal 2026 indexed brackets
      MONTREAL_BRACKETS: [
        { upTo: 61500, rate: 0.005 },
        { upTo: 307800, rate: 0.01 },
        { upTo: 552300, rate: 0.015 },
        { upTo: 1104700, rate: 0.02 },
        { upTo: 2136500, rate: 0.025 },
        { upTo: 3113000, rate: 0.035 },
        { upTo: Infinity, rate: 0.04 }
      ],
      calculate(price, city = 'standard', isFirstTimeBuyer = false) {
        const brackets = city === 'montreal' ? this.MONTREAL_BRACKETS : this.STANDARD_BRACKETS;
        let remaining = Math.max(0, Number(price) || 0);
        let prevLimit = 0;
        let tax = 0;
        for (const b of brackets) {
          if (remaining <= prevLimit) break;
          const taxableInBracket = Math.min(remaining, b.upTo) - prevLimit;
          tax += taxableInBracket * b.rate;
          prevLimit = b.upTo;
        }
        const credit = isFirstTimeBuyer ? Math.min(tax, this.FIRST_TIME_BUYER_CREDIT) : 0;
        return {
          grossTax: tax,
          firstTimeCredit: credit,
          netTax: Math.max(0, tax - credit)
        };
      }
    },
    TAL_2026: {
      BASE_GUIDELINE_PCT: 5.9,
      MUNICIPAL_TAX_PASSTHROUGH: true,
      WINTER_TIRE_MANDATE_START: '12-01',
      WINTER_TIRE_MANDATE_END: '03-15'
    },
    HYDRO_QUEBEC_TARIF_D_2026: {
      DAILY_ACCESS_FEE: 0.4615,
      TIER1_DAILY_KWH_LIMIT: 40,
      TIER1_RATE: 0.069, // ~$0.07/kWh
      TIER2_RATE: 0.1065 // ~$0.10/kWh
    },
    SAAQ_USED_CAR: {
      QST_RATE: 0.09975,
      GST_RATE: 0.05,
      /**
       * Private sale: No GST; QST is 9.975% on max(salePrice, bookValue) if < 10 years old.
       * Dealer sale: 5% GST + 9.975% QST on salePrice.
       */
      calculateTaxes(salePrice, bookValue, isDealer = false, vehicleAgeYears = 5) {
        const price = Math.max(0, Number(salePrice) || 0);
        const book = Math.max(0, Number(bookValue) || 0);
        if (isDealer) {
          const gst = price * this.GST_RATE;
          const qst = price * this.QST_RATE;
          return { taxableValue: price, gst, qst, totalTax: gst + qst };
        }
        const taxableValue = vehicleAgeYears < 10 ? Math.max(price, book) : price;
        const qst = taxableValue * this.QST_RATE;
        return { taxableValue, gst: 0, qst, totalTax: qst };
      }
    }
  };

  global.QUEBEC_RULES = QUEBEC_RULES_2026;
})(window);
