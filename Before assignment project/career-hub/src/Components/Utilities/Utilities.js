const getAppliedList = () => {
  const createAppliedList = localStorage.getItem("Applied-list");
  if (createAppliedList) {
    const AppliedListInt = JSON.parse(createAppliedList);
    return AppliedListInt;
  } else {
    return [];
  }
};

const addAppliedList = (id) => {
  const appliedList = getAppliedList();

  if (appliedList.includes(id)) {
    console.log("Already I is exist!");
  } else {
    appliedList.push(id);
    const strAppliedList = JSON.stringify(appliedList);
    localStorage.setItem("Applied-list", strAppliedList);
  }
};

export { addAppliedList, getAppliedList };
