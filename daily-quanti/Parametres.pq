// Parametres — un seul endroit à changer quand le dépôt du SI déménage.
// Dans Power Query : Nouvelle requête > Requête vide > Éditeur avancé, coller ce code,
// puis renommer la requête "DossierExport".
"\\\\srv-si\\exports\\daily"
    meta [IsParameterQuery = true, Type = "Text", IsParameterQueryRequired = true]
