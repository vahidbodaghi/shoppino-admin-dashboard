
const API_URL =
  "https://shoppino-e6348-default-rtdb.firebaseio.com";


async function getData(path) {
  const response = await fetch(`${API_URL}/${path}.json`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }

  return response.json();
}


async function addData(path, data) {
  const response = await fetch(`${API_URL}/${path}.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to add data to ${path}`);
  }

  const result = await response.json();

  return {
    id: result.name,
    ...data,
  };
}


async function updateData(path, id, data) {
  const response = await fetch(
    `${API_URL}/${path}/${id}.json`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to update data in ${path}`);
  }

  return response.json();
}

async function deleteData(path, id) {
  const response = await fetch(
    `${API_URL}/${path}/${id}.json`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to delete data from ${path}`);
  }

  return true;
}

export {
  getData,
  addData,
  updateData,
  deleteData,
};
