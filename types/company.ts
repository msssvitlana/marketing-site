export type CompanyStat = {
  id: string;
  value: string;
  label: string;
};

export type CompanyPrinciple = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type CompanyAdvantage = {
  id: string;
  description: string;
};

export type CompanyFeature = {
  id: string;
  href?: string;
  label: string;
  icon: string;
};

export type CompanyService = {
  id: string;
  anchor: string;
  photo: string;
  title: string;
  description: string;
};

export type CompanyWorkProcessStepIcon = {
  icon: string;
  width: number;
};

export type CompanyWorkProcessStep = {
  id: string;
  stepIcon: CompanyWorkProcessStepIcon;
  title: string;
  description: string;
};
