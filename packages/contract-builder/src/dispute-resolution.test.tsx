import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import type { ContractData } from './contract';
import DisputeResolutionForm, { getDisputeMethod } from './DisputeResolutionForm';
import ContractPreview from './ContractPreview';

const base = (overrides: Partial<ContractData> = {}): ContractData =>
  ({
    clientName: 'Acme',
    clientAddress: '1 Main',
    contractorName: 'Jane',
    contractorAddress: '2 Oak',
    contractType: 'independent-contractor',
    services: 'Design',
    useExhibitA: false,
    paymentRates: '$100/hr',
    expenseType: 'contractor-pays',
    reimbursableExpenses: '',
    contractorStatus: [],
    insuranceTypes: [],
    autoInsuranceAmount: '',
    generalInsuranceAmount: '',
    termEndDate: '',
    terminationType: 'no-cause',
    terminationNotice: '',
    disputeResolution: 'court',
    confidentialityOther: '',
    allowAssignment: false,
    ...overrides,
  }) as ContractData;

describe('getDisputeMethod', () => {
  it('reads string methods', () => {
    expect(getDisputeMethod('peoples-court')).toBe('peoples-court');
  });

  it('reads legacy nested method objects', () => {
    expect(getDisputeMethod({ method: 'rapid-ruling' })).toBe('rapid-ruling');
  });
});

describe('DisputeResolutionForm', () => {
  it('offers People’s Court as an option and reports the method as a string', () => {
    const updateContractData = vi.fn();
    render(
      <DisputeResolutionForm
        contractData={base()}
        updateContractData={updateContractData}
        contractType="independent-contractor"
      />,
    );
    expect(screen.getByLabelText(/People.s Court Arbitration/i)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText(/People.s Court Arbitration/i));
    expect(updateContractData).toHaveBeenCalledWith('disputeResolution', 'peoples-court');
  });

  it('shows the comparison tables', () => {
    render(
      <DisputeResolutionForm
        contractData={base()}
        updateContractData={vi.fn()}
        contractType="independent-contractor"
      />,
    );
    expect(screen.getByText(/Compare methods/i)).toBeInTheDocument();
    expect(screen.getByText(/\$56\.70/)).toBeInTheDocument();
    expect(screen.getByText(/\$283\.50/)).toBeInTheDocument();
  });
});

describe('ContractPreview dispute clause', () => {
  it('renders the People’s Court intake link when that method is selected', () => {
    render(
      <ContractPreview
        contractData={base({
          disputeResolution: 'peoples-court',
          peoplesCourtProcedure: 'ai-only',
        })}
        onBack={vi.fn()}
      />,
    );
    expect(screen.getByText(/peoplescourt\.ai\/intake/)).toBeInTheDocument();
    expect(screen.getByText(/AI-only tier/)).toBeInTheDocument();
  });

  it('renders the Rapid Ruling clause when that method is selected', () => {
    render(
      <ContractPreview
        contractData={base({ disputeResolution: 'rapid-ruling' })}
        onBack={vi.fn()}
      />,
    );
    expect(screen.getByText(/RapidRuling/)).toBeInTheDocument();
  });
});
