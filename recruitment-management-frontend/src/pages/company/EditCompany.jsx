const handleSubmit = async (e) => {
  e.preventDefault();

  setSaving(true);

  try {
    await companyService.updateCompany(id, company);

    alert("Company updated successfully.");

    navigate("/companies", { replace: true });
  } catch (error) {
    console.error(error);
    alert("Failed to update company.");
  } finally {
    setSaving(false);
  }
};
