import { Spinner } from "@/components/ui/spinner"

import { AnnotationNumber, Example } from "../layout/doc"

// Tamanhos (prop `size`) do Spinner. Figma: nodes 502:18034 (IB) e 2219:30116
// (APP). Um por linha, com o número à esquerda e 24px entre eles, como nos
// boards; os Spinners ficam centralizados entre si.

const sizes = [16, 20, 24, 32, 40, 56] as const

export function SpinnerSizesExample() {
  return (
    <Example label="Tamanhos do Spinner, do menor para o maior: 1. 16px; 2. 20px; 3. 24px, o padrão; 4. 32px; 5. 40px; 6. 56px">
      <div className="inline-grid grid-cols-[14px_auto] items-center gap-6">
        {sizes.map((size, i) => (
          <div key={size} className="contents">
            <AnnotationNumber number={i + 1} />
            <Spinner size={size} className="justify-self-center" />
          </div>
        ))}
      </div>
    </Example>
  )
}
