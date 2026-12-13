import "@/styles/globals.css";

import { NextUIProvider } from "@nextui-org/react";
import type { AppProps } from "next/app";
import Script from "next/script";
import { useEffect } from "react";
import AnalyticsService from "@/services/Analytics.service";
import { MDXProvider } from '@mdx-js/react';

const mdxComponents = {
  // Componentes customizados para MDX
  h1: (props: any) => <h1 className="text-4xl font-bold my-4" {...props} />,
  h2: (props: any) => <h2 className="text-3xl font-bold my-3" {...props} />,
  h3: (props: any) => <h3 className="text-2xl font-semibold my-2" {...props} />,
  p: (props: any) => <p className="my-2 leading-7" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside my-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside my-2" {...props} />,
  code: (props: any) => <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm" {...props} />,
  pre: (props: any) => <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto my-4" {...props} />,
};

export default function App({ Component, pageProps }: AppProps) {
  
  /**
   * Inicializa o Amplitude assim que a aplicação carrega
   * isso garante que o Amplitude esteja pronto, é preciso
   * definior o enable() quando o usuário der consentimento.
   * 
   * Em produção implemente apenas depois do consentimento
   * do usuário, para respeitar GDPR e outras regulações de privacidade.
   */
  useEffect(() => {
    if(process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY) {
      AnalyticsService.getInstance().enable().catch((err) => {
        console.error("Failed to enable analytics:", err);
      });
    } else {
      console.warn("Amplitude API key is missing. Analytics will be disabled.");
    }
  }, []);

  return (
    <MDXProvider components={mdxComponents}>
      <NextUIProvider>
        <Component {...pageProps} />
        <Script
          id="monitor-signs"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
        (function(h,o,t,j,a,r){
          h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
          h._hjSettings={hjid:3896391,hjsv:6};
          a=o.getElementsByTagName('head')[0];
          r=o.createElement('script');r.async=1;
          r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
          a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=')`,
          }}
        />
      </NextUIProvider>
    </MDXProvider>
  );
}
