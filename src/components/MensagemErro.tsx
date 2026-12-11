interface MensagemErroProps {
  mensagem: string;
  onTentarNovamente?: () => void;
}

export function MensagemErro({ mensagem, onTentarNovamente }: MensagemErroProps) {
  return (
    <div className="alerta alerta--erro" role="alert">
      <p>{mensagem}</p>
      {onTentarNovamente && (
        <button type="button" className="botao botao--secundario" onClick={onTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  );
}
