import {
  DisplayProcessor,
  SpecReporter,
  StacktraceOption,
} from "jasmine-spec-reporter";

import SuiteInfo = jasmine.JasmineStartedInfo;

class CustomProcessor extends DisplayProcessor {
  public displayJasmineStarted(info: SuiteInfo, log: string): string {
    return `${log} with ${info.totalSpecsDefined} specs`;
  }
  //   public displayFailedSpec(spec: CustomReporterResult, log: string): string {
  //     return `*** ${log}`;
  //   }
  //   public displayStackTrace(
  //     spec: CustomReporterResult,
  //     log: string,
  //     stack: string
  //   ): string {
  //     return `### ${log} ${stack}`;
  //   }
}

export const reporter = new SpecReporter({
  spec: {
    displayStacktrace: StacktraceOption.PRETTY,
  },
  customProcessors: [CustomProcessor],
});
jasmine.getEnv().clearReporters();
jasmine.getEnv().addReporter(reporter);
