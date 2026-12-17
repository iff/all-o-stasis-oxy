import * as Sentry from "@sentry/nextjs";
import type { NextPageContext } from "next";
import NextError, { type ErrorProps } from "next/error";

const ErrorPage = (props: ErrorProps) => <NextError statusCode={props.statusCode} />;

ErrorPage.getInitialProps = async (context: NextPageContext): Promise<ErrorProps> => {
  await Sentry.captureUnderscoreErrorException(context);
  return NextError.getInitialProps(context);
};

export default ErrorPage;
