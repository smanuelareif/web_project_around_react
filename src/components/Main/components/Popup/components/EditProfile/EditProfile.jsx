export default function EditProfile() {
  return (
    <form
      className="popup__form"
      name="edit-profile-form"
      id="edit-profile-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_name"
          name="name"
          id="profile-name"
          placeholder="Nome"
          type="text"
          required
          minLength="2"
          maxLength="40"
        />
        <span className="popup__error" id="profile-name-error"></span>
      </label>

      <label className="popup__field">
        <input
          className="popup__input popup__input_type_description"
          name="description"
          id="profile-description"
          placeholder="Sobre mim"
          type="text"
          required
          minLength="2"
          maxLength="200"
        />
        <span className="popup__error" id="profile-description-error"></span>
      </label>

      <button className="button popup__button" type="submit">
        Salvar
      </button>
    </form>
  );
}
