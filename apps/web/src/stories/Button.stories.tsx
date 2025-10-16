import { Button } from "@nextjs-playground/design-system";
import type { Meta, StoryObj } from "@storybook/react";
import { Download, Mail, Trash2 } from "lucide-react";

/**
 * Il componente Button è un pulsante altamente personalizzabile
 * che supporta diverse varianti, dimensioni e stati.
 */
const meta = {
  title: "Design System/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
      description: "Variante visuale del pulsante",
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
      description: "Dimensione del pulsante",
    },
    disabled: {
      control: "boolean",
      description: "Disabilita il pulsante",
    },
    asChild: {
      control: "boolean",
      description: "Renderizza come child component",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Pulsante con stile predefinito
 */
export const Default: Story = {
  args: {
    children: "Button",
    variant: "default",
  },
};

/**
 * Pulsante con stile secondario
 */
export const Secondary: Story = {
  args: {
    children: "Secondary",
    variant: "secondary",
  },
};

/**
 * Pulsante con bordo (outline)
 */
export const Outline: Story = {
  args: {
    children: "Outline",
    variant: "outline",
  },
};

/**
 * Pulsante per azioni distruttive
 */
export const Destructive: Story = {
  args: {
    children: "Destructive",
    variant: "destructive",
  },
};

/**
 * Pulsante fantasma (ghost)
 */
export const Ghost: Story = {
  args: {
    children: "Ghost",
    variant: "ghost",
  },
};

/**
 * Pulsante come link
 */
export const Link: Story = {
  args: {
    children: "Link",
    variant: "link",
  },
};

/**
 * Pulsante piccolo
 */
export const Small: Story = {
  args: {
    children: "Small",
    size: "sm",
  },
};

/**
 * Pulsante grande
 */
export const Large: Story = {
  args: {
    children: "Large",
    size: "lg",
  },
};

/**
 * Pulsante con icona
 */
export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Mail className="mr-2 h-4 w-4" />
        Login with Email
      </>
    ),
  },
};

/**
 * Pulsante con solo icona
 */
export const IconOnly: Story = {
  args: {
    children: <Download className="h-4 w-4" />,
    size: "icon",
  },
};

/**
 * Pulsante disabilitato
 */
export const Disabled: Story = {
  args: {
    children: "Disabled",
    disabled: true,
  },
};

/**
 * Tutte le varianti in una singola view
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="default">Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button>
          <Mail className="mr-2 h-4 w-4" />
          With Icon
        </Button>
        <Button variant="secondary">
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
        <Button variant="destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </div>
    </div>
  ),
};
