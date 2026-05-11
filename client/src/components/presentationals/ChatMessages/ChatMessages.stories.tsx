import type { Meta, StoryObj } from "@storybook/react-vite";

import ChatMessages from "./ChatMessages";

const meta = {
  component: ChatMessages,
} satisfies Meta<typeof ChatMessages>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    conversationHistory: [
      {
        question: "Que faire en cas de blessure sanglante au bureau ?",
        answer:
          "En cas de blessure sanglante au bureau, la priorité est de maîtriser le saignement. Appuyez fermement sur la plaie avec un tissu propre ou une compresse stérile pendant au moins 10 minutes sans relâcher. Si le saignement est abondant ou ne s'arrête pas, appelez les secours (15 ou 18) immédiatement.",
        sources: [
          {
            title: "Conduite à tenir face aux plaies - Croix-Rouge française",
            url: "https://www.croix-rouge.fr/premiers-secours/plaies",
          },
        ],
      },
      {
        question:
          "Que faire si un collègue se blesse grièvement et perd beaucoup de sang ?",
        answer:
          "Si un collègue perd beaucoup de sang, appelez immédiatement le 15 (SAMU) ou le 18 (pompiers). En attendant les secours, allongez la victime pour éviter le choc, comprimez la plaie avec les deux mains en maintenant une pression forte et continue. N'enlevez jamais l'objet planté dans la plaie. Parlez à la victime pour la rassurer et surveiller son état de conscience.",
        sources: [
          {
            title: "Gestion des hémorragies - Ameli.fr",
            url: "https://www.ameli.fr/assure/sante/urgence/hemorragie",
          },
        ],
      },
    ],
    conversationName: "Blessures au bureau",
  },
};
