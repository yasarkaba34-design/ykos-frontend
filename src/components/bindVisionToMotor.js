const PENDING_LABEL = "PENDING_MODEL";

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function candidateRows(record) {
  return [record?.glyphs, record?.detections, record?.candidates, record?.results]
    .find(Array.isArray) || [];
}

function findCatalogEntry(row, glyphCatalog) {
  const key = String(
    row?.glyph_id ?? row?.catalog_id ?? row?.class_id ?? row?.label ?? row?.id ?? ""
  ).trim();

  return asArray(glyphCatalog).find((entry) =>
    [entry?.id, entry?.kod, entry?.code, entry?.label, entry?.ad]
      .filter(Boolean)
      .some((value) => String(value) === key)
  );
}

function scoreOf(row) {
  const score = Number(row?.score ?? row?.confidence ?? row?.probability ?? 0);
  return Number.isFinite(score) ? score : 0;
}

function labelOf(row) {
  return String(row?.label ?? row?.class_name ?? row?.glyph_id ?? row?.id ?? "").trim();
}

function tokenOf(row, catalogEntry) {
  return String(
    row?.sequence_token ??
      row?.reading ??
      row?.root ??
      catalogEntry?.kokler?.[0] ??
      catalogEntry?.reading ??
      catalogEntry?.label ??
      ""
  ).trim();
}

export function buildMotorPayloadFromVision(analysisRecord, glyphCatalog = []) {
  const rows = candidateRows(analysisRecord);
  const accepted = [];
  const pending = [];

  rows.forEach((row, index) => {
    const label = labelOf(row);
    const score = scoreOf(row);
    const catalogEntry = findCatalogEntry(row, glyphCatalog);
    const token = tokenOf(row, catalogEntry);
    const normalized = { ...row, index, label, score, token, catalog_id: catalogEntry?.id ?? null };

    if (score <= 0 || label === PENDING_LABEL || token === PENDING_LABEL || !token) {
      pending.push(normalized);
      return;
    }

    accepted.push(normalized);
  });

  const source = {
    ...(analysisRecord?.source || {}),
    source_type: analysisRecord?.source?.source_type ?? analysisRecord?.source_type ?? null,
    country: analysisRecord?.source?.country ?? analysisRecord?.country ?? null,
    region: analysisRecord?.source?.region ?? analysisRecord?.region ?? null,
    record_id: analysisRecord?.source?.record_id ?? analysisRecord?.record_id ?? analysisRecord?.id ?? null,
  };

  return {
    id: analysisRecord?.id ?? source.record_id ?? `vision-${Date.now()}`,
    imported_at: new Date().toISOString(),
    origin: "YKOS_VISION",
    source,
    sequenceText: accepted.map((item) => item.token).join(" "),
    accepted,
    pending,
    raw: analysisRecord,
  };
}
