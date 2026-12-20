export default function Card(props) {
  const { name, link, isLiked } = props.card;
  const { onCardClick } = props;
  const { onCardDelete } = props;

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={() => onCardClick(props.card)}
      />

      <button
        aria-label="Excluir cartão"
        className="card__delete-button"
        type="button"
        onClick={onCardDelete}
      />

      <div className="card__description">
        <h2 className="card__title">{name}</h2>

        <button
          aria-label="Botão de curtir"
          type="button"
          className={`card__like-button ${
            isLiked ? "card__like-button_is-active" : ""
          }`}
        />
      </div>
    </li>
  );
}
