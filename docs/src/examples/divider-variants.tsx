import { DataItem } from "@/components/ui/data-item"
import { Divider } from "@/components/ui/divider"

import { AnnotationNumber, Example } from "../layout/doc"
import { personal, preferences } from "./divider-content"

// Orientação: os mesmos dados empilhados e lado a lado, com 320px. O número
// fica em cima de cada item, que ocupa boa parte do box.

const [name] = personal.items
const [language] = preferences.items

export function DividerOrientationExample() {
  return (
    <Example
      label={`Orientações do Divider: 1. Horizontal, uma linha entre ${name.label} e ${language.label}, um embaixo do outro; 2. Vertical, uma linha em pé entre ${name.label} e ${language.label}, lado a lado`}
    >
      <div className="flex w-80 flex-col gap-10">
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={1} />
          <div className="flex flex-col gap-4">
            <DataItem {...name} />
            <Divider />
            <DataItem {...language} />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={2} />
          <div className="flex gap-4">
            <DataItem {...name} className="flex-1" />
            <Divider orientation="vertical" />
            <DataItem {...language} className="flex-1" />
          </div>
        </div>
      </div>
    </Example>
  )
}
