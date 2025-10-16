import { Entry } from "contentful";

// Import dei componenti CMS
import { BlogPage } from "./BlogPage";
import { CardGrid } from "./CardGrid";
import { CtaBlock } from "./CtaBlock";
import { HeroSection } from "./HeroSection";
import { TextBlock } from "./TextBlock";

// Mappa dei Content Types ai componenti React
const COMPONENT_MAP: Record<string, React.ComponentType<any>> = {
  heroSection: HeroSection,
  cardGrid: CardGrid,
  textBlock: TextBlock,
  ctaBlock: CtaBlock,
  blogPage: BlogPage,
  // Aggiungi qui altri componenti man mano che li crei
};

interface ComponentRendererProps {
  component: Entry<any>;
  index?: number;
}

/**
 * ComponentRenderer - Renderizza dinamicamente i componenti basandosi sul Content Type di Contentful
 * Questo è il cuore dell'architettura headless CMS
 */
export function ComponentRenderer({
  component,
  index = 0,
}: ComponentRendererProps) {
  // Estrai il content type dall'entry di Contentful
  const contentType = component.sys.contentType?.sys.id;

  if (!contentType) {
    console.warn("Component has no content type:", component);
    return null;
  }

  // Trova il componente React corrispondente
  const Component = COMPONENT_MAP[contentType];

  if (!Component) {
    console.warn(`No component found for content type: ${contentType}`);
    return (
      <div className="p-4 border border-dashed border-yellow-500 bg-yellow-50 rounded-lg my-4">
        <p className="text-sm text-yellow-800">
          ⚠️ Component type <strong>{contentType}</strong> not implemented yet
        </p>
        <pre className="mt-2 text-xs overflow-auto">
          {JSON.stringify(component.fields, null, 2)}
        </pre>
      </div>
    );
  }

  // Renderizza il componente con i suoi dati
  return (
    <div key={component.sys.id} data-component-type={contentType}>
      <Component data={component.fields} />
    </div>
  );
}

/**
 * ComponentList - Renderizza una lista di componenti in ordine
 */
interface ComponentListProps {
  components: Entry<any>[];
}

export function ComponentList({ components }: ComponentListProps) {
  if (!components || components.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center text-muted-foreground">
        <p>No components to display</p>
      </div>
    );
  }

  return (
    <>
      {components.map((component, index) => (
        <ComponentRenderer
          key={component.sys.id}
          component={component}
          index={index}
        />
      ))}
    </>
  );
}
