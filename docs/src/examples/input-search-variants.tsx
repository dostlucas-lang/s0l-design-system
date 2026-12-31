import { Fragment } from "react"

import { InputSearch } from "@/components/ui/input-search"

import { AnnotationNumber, Example } from "../layout/doc"
import { SEARCH, USER } from "./input-search-content"
import { ForcedState } from "./input-text-content"

// Estados do Input Search: os do Input Text, na mesma ordem, sem o Error, que
// o componente não tem. Hover e Active ficam fixos no campo real.

function Field(props: { readOnly?: boolean }) {
  return (
    <InputSearch
      placeholder={SEARCH}
      defaultValue={USER.value}
      className="w-70"
      {...props}
    />
  )
}

const states = [
  <Field />,
  <ForcedState state="hover">
    <Field />
  </ForcedState>,
  <ForcedState state="focus-within">
    <Field />
  </ForcedState>,
  <Field readOnly />,
  <InputSearch placeholder={SEARCH} disabled className="w-70" />,
]

export function InputSearchStatesExample() {
  return (
    <Example
      label={`Os cinco estados do Input Search, de cima para baixo: 1. Default, com ${USER.value}; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco; 4. Read Only, com o texto e a borda apagados; 5. Disabled, apagado, com o placeholder ${SEARCH}`}
    >
      <div className="grid grid-cols-[14px_auto] items-center gap-x-5 gap-y-8">
        {states.map((state, i) => (
          <Fragment key={i}>
            <AnnotationNumber number={i + 1} />
            {state}
          </Fragment>
        ))}
      </div>
    </Example>
  )
}
