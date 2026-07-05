import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

class SummaryReporter implements Reporter {
  private passed = 0;
  private failed = 0;
  private skipped = 0;
  private failedTests: string[] = [];

  onBegin(_config: FullConfig, suite: Suite): void {
    const totalTests = suite.allTests().length;
    console.log(`\n[SummaryReporter] Starting run: ${totalTests} tests`);
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status === 'passed') {
      this.passed += 1;
      return;
    }

    if (result.status === 'skipped') {
      this.skipped += 1;
      return;
    }

    this.failed += 1;
    this.failedTests.push(test.title);
  }

  onEnd(result: FullResult): void {
    console.log('\n[SummaryReporter] Run summary:');
    console.log(`passed: ${this.passed}`);
    console.log(`failed: ${this.failed}`);
    console.log(`skipped: ${this.skipped}`);

    if (this.failedTests.length > 0) {
      console.log('\n[SummaryReporter] Failed tests:');
      for (const failedTest of this.failedTests) {
        console.log(`- ${failedTest}`);
      }
    }

    console.log(`\n[SummaryReporter] Overall status: ${result.status}`);
  }
}

export default SummaryReporter;
