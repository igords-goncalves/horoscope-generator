import Link from "next/link";
import { useRouter } from "next/router";
import { ReactNode } from "react";

interface DocsLayoutProps {
  children: ReactNode;
}

const navigation = [
  {
    title: "Conceito do App",
    links: [
      { title: "Visão Geral do App", href: "/docs/product/vision" },
      { title: "Roadmap do Produto", href: "/docs/product/roadmap" },
      { title: "Personas", href: "/docs/product/personas" },
    ],
  },
  {
    title: "Analytics",
    links: [
      {
        title: "Plano de Analytics",
        href: "/docs/product/analytics/analytics-plan",
      },
      { title: "Eventos", href: "/docs/product/analytics/events" },
    ],
  },
  {
    title: "Arquitetura e Engenharia",
    links: [
      {
        title: "Visão Geral",
        href: "/docs/architecture/architecture-overview",
      },
      { title: "Modelo de Domínio", href: "/docs/architecture/domain-model" },
      {
        title: "Diretrizes de Desenvolvimento",
        href: "/docs/engineering/development-guidelines",
      },
      {
        title: "Estratégia de Testes",
        href: "/docs/engineering/testing-strategy",
      },
    ],
  },
  // TODO: Remover comentário na fase de implementação de nova arquitetura
  // {
  //   title: "Registro de Decisões Técnicas (ADR)",
  //   links: [
  //     { title: "Decisões Técnicas", href: "/docs/engineering/decisions" },
  //   ],
  // },
  // {
  //   title: "Diagramas de Arquitetura",
  //   links: [
  //     {
  //       title: "Diagrama de Componentes",
  //       href: "/docs/architecture/diagrams/",
  //     },
  //   ],
  // },
  {
    title: "Pesquisa e Descoberta",
    links: [
      {
        title: "Roadmap de Aprendizados",
        href: "/docs/learning/learning-roadmap",
      },
      { title: "Lições Aprendidas", href: "/docs/learning/lessons-learned" },
    ],
  },
];

export default function DocsLayout({ children }: DocsLayoutProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="flex">
        <aside className="w-64 min-h-screen border-r border-gray-200 dark:border-gray-800 p-6 overflow-y-auto">
          <Link href="/docs" className="block mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Documentação
            </h2>
          </Link>

          <nav className="space-y-8">
            {navigation.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                  {section.title}
                </h3>
                <hr />
                <ul className="space-y-2">
                  {section.links.map((link) => {
                    const isActive = router.pathname === link.href;
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                            isActive
                              ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium"
                              : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                          }`}
                        >
                          {link.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
            <Link
              href="/"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              ← Voltar para o App
            </Link>
          </div>
        </aside>

        <main className="flex-1 px-8 py-8 max-w-4xl">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            {children}
          </article>
        </main>
      </div>
    </div>
  );
}
