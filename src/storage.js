const STORAGE_NAME = "Rosina-GiftCard-Data";

const storage = {
  getData: () => {
    const data =
      localStorage.getItem(STORAGE_NAME) ||
      `{
      "username":"Claudia Corvalán",
      "product":"Cambio de look",
      "date":"2025-12-18"
    }`;
    return JSON.parse(data);
  },
  saveData: (data) => {
    localStorage.setItem(STORAGE_NAME, JSON.stringify(data));
  },
};

export default storage;
