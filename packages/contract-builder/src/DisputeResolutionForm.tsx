/**
 * @fileoverview Dispute Resolution Form Component
 *
 * Select and configure dispute resolution methods for employment and
 * contractor agreements: online arbitration (Rapid Ruling, People's Court),
 * mediation, custom arbitration, and traditional court.
 */

import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Info,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Shield,
  ExternalLink,
} from 'lucide-react';
import type { ContractData, DisputeResolutionMethod } from './contract';

interface DisputeResolutionFormProps {
  contractData: ContractData;
  updateContractData: (field: string, value: any) => void;
  contractType: 'independent-contractor' | 'employee' | 'co-founder';
}

const STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

/** Normalize legacy nested `{ method }` shape and string methods. */
export function getDisputeMethod(
  disputeResolution: ContractData['disputeResolution'] | { method?: DisputeResolutionMethod } | null | undefined,
): DisputeResolutionMethod | '' {
  if (!disputeResolution) return '';
  if (typeof disputeResolution === 'string') return disputeResolution;
  if (typeof disputeResolution === 'object' && 'method' in disputeResolution) {
    return disputeResolution.method || '';
  }
  return '';
}

const DisputeResolutionForm: React.FC<DisputeResolutionFormProps> = ({
  contractData,
  updateContractData,
  contractType,
}) => {
  const method = getDisputeMethod(contractData.disputeResolution);

  const setMethod = (value: DisputeResolutionMethod) => {
    updateContractData('disputeResolution', value);
  };

  const workerLabel =
    contractType === 'employee'
      ? 'Employee'
      : contractType === 'co-founder'
        ? 'Co-Founder'
        : 'Contractor';

  return (
    <div className="space-y-6">
      <div className="space-y-4 text-slate-100">
        <Label className="text-lg font-semibold text-slate-100">Dispute Resolution Method</Label>
        <RadioGroup value={method} onValueChange={(value) => setMethod(value as DisputeResolutionMethod)}>
          <div className="grid gap-4">
            {/* Rapid Ruling */}
            <Card className="border-2 bg-slate-900 text-slate-100 hover:border-purple-300 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="rapid-ruling" id="rapid-ruling" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="rapid-ruling" className="text-base font-medium cursor-pointer text-slate-100">
                        Rapid Ruling Arbitration
                      </Label>
                      <Badge variant="outline" className="text-xs bg-green-900/10 text-green-200">
                        Recommended
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-purple-900/10 text-purple-200">
                        Lowest Cp
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-200 mb-2">
                      100% online arbitration with Mediation and Civil Arbitration, Inc. d/b/a RapidRuling.
                      Resolves disputes in weeks instead of months with transparent cost structure.
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>3-6 weeks</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        <span>$275-$1,200</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* People's Court */}
            <Card className="border-2 bg-slate-900 text-slate-100 hover:border-cyan-300 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="peoples-court" id="peoples-court" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="peoples-court" className="text-base font-medium cursor-pointer text-slate-100">
                        People&apos;s Court Arbitration
                      </Label>
                      <Badge variant="outline" className="text-xs bg-cyan-900/20 text-cyan-200">
                        AI-native
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-200 mb-2">
                      100% online, AI-native arbitration. Both parties submit their claims and evidence
                      online, and an AI tribunal or AI-assisted human arbitrator issues a reasoned written
                      decision.
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>1-4 weeks</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        <span>From $1.67</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* ADR */}
            <Card className="border-2 bg-slate-900 text-slate-100 hover:border-green-300 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="mediation" id="mediation" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="mediation" className="text-base font-medium cursor-pointer text-slate-100">
                        Alternative Dispute Resolution (ADR)
                      </Label>
                    </div>
                    <p className="text-sm text-slate-200 mb-2">
                      Voluntary process where a neutral mediator helps parties reach a mutually acceptable
                      resolution. Faster and less expensive than court.
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>1-3 months</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        <span>$2K-$10K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Custom Arbitration */}
            <Card className="border-2 bg-slate-900 text-slate-100 hover:border-orange-300 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="custom-arbitration" id="custom-arbitration" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Label
                        htmlFor="custom-arbitration"
                        className="text-base font-medium cursor-pointer text-slate-100"
                      >
                        Custom Arbitration
                      </Label>
                      <Badge variant="outline" className="text-xs bg-orange-900/10 text-orange-200">
                        Custom
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-200 mb-2">
                      Custom arbitration with specific rules, location, and arbitrator selection. Flexible
                      but requires more configuration.
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>2-6 months</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        <span>$5K-$25K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Traditional Court */}
            <Card className="border-2 bg-slate-900 text-slate-100 hover:border-blue-300 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="court" id="court" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Label htmlFor="court" className="text-base font-medium cursor-pointer text-slate-100">
                        Traditional Court System
                      </Label>
                      <Badge variant="outline" className="text-xs bg-slate-800 text-slate-200">
                        Standard
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-200 mb-2">
                      Resolve disputes through the traditional court system. Higher costs and longer
                      timelines, but provides full legal process and appeal rights.
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>6-18 months</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        <span>$10K-$50K+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </RadioGroup>
      </div>

      {/* Comparison table */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader className="pb-2">
          <CardTitle className="text-slate-100 text-base">Compare methods &amp; costs</CardTitle>
          <p className="text-sm text-slate-400">
            Side-by-side differences across all five options. Full write-up:{' '}
            <a
              href="/docs/pages/dispute-resolution"
              className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
            >
              Dispute resolution comparison
            </a>
            .
          </p>
        </CardHeader>
        <CardContent className="space-y-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-slate-300">
                <th className="py-2 pr-3 font-medium">Method</th>
                <th className="py-2 pr-3 font-medium">Who decides?</th>
                <th className="py-2 pr-3 font-medium">Time</th>
                <th className="py-2 font-medium">Cost</th>
              </tr>
            </thead>
            <tbody className="text-slate-200">
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-3 font-medium text-cyan-200">People&apos;s Court</td>
                <td className="py-2 pr-3">AI tribunal or AI-assisted human</td>
                <td className="py-2 pr-3">1-4 weeks</td>
                <td className="py-2">5.67% ($1.67 min); +$310 for human arbitrator</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-3 font-medium text-purple-200">Rapid Ruling</td>
                <td className="py-2 pr-3">Human arbitrator</td>
                <td className="py-2 pr-3">3-6 weeks</td>
                <td className="py-2">$275–$1,200 filing + hourly / answer fees</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-3 font-medium">ADR</td>
                <td className="py-2 pr-3">Parties, with a mediator</td>
                <td className="py-2 pr-3">1-3 months</td>
                <td className="py-2">$2K–$10K</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-3 font-medium">Custom Arbitration</td>
                <td className="py-2 pr-3">Party-chosen arbitrator</td>
                <td className="py-2 pr-3">2-6 months</td>
                <td className="py-2">$5K–$25K</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">Traditional Court</td>
                <td className="py-2 pr-3">Judge or jury</td>
                <td className="py-2 pr-3">6-18 months</td>
                <td className="py-2">$10K–$50K+</td>
              </tr>
            </tbody>
          </table>

          <div>
            <h4 className="text-slate-200 font-medium mb-2">Online arbitration fees (sample invoices)</h4>
            <table className="w-full min-w-[520px] text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700 text-slate-300">
                  <th className="py-2 pr-3 font-medium">Invoice</th>
                  <th className="py-2 pr-3 font-medium">Rapid Ruling</th>
                  <th className="py-2 pr-3 font-medium">People&apos;s Court (AI-only)</th>
                  <th className="py-2 font-medium">People&apos;s Court (AI + human)</th>
                </tr>
              </thead>
              <tbody className="text-slate-200">
                <tr className="border-b border-slate-800">
                  <td className="py-2 pr-3 font-medium">$1,000</td>
                  <td className="py-2 pr-3">$400 + hourly fees</td>
                  <td className="py-2 pr-3">$56.70</td>
                  <td className="py-2">$366.70</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium">$5,000</td>
                  <td className="py-2 pr-3">$400 + hourly fees</td>
                  <td className="py-2 pr-3">$283.50</td>
                  <td className="py-2">$593.50</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500 mt-2">
              Combined fees for both parties as of December 14, 2026. Assumes an answer, no counterclaim,
              and no appeal.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Rapid Ruling config */}
      {method === 'rapid-ruling' && (
        <Card className="bg-purple-900/80 border-purple-700">
          <CardHeader>
            <CardTitle className="text-purple-100 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Rapid Ruling Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg border border-purple-700 bg-purple-900/60">
              <h4 className="font-semibold text-purple-100 mb-2">Cost Structure</h4>
              <div className="grid grid-cols-2 gap-4 text-sm text-purple-200">
                <div>
                  <strong>Filing Fees:</strong>
                  <ul className="mt-1 space-y-1 text-white">
                    <li>• Claims up to $50,000: $275</li>
                    <li>• Claims $50K-$100K: $400</li>
                    <li>• Claims $100K-$500K: $600</li>
                    <li>• Claims $500K-$1M: $900</li>
                    <li>• Claims $1M-$1.25M: $1,200</li>
                  </ul>
                </div>
                <div>
                  <strong>Additional Costs:</strong>
                  <ul className="mt-1 space-y-1 text-white">
                    <li>• Arbitrator: $300/hour</li>
                    <li>• Answer Fee: $75-$150</li>
                    <li>• Hearing Request: $500</li>
                    <li>• Motion Fees: $25-$350</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-purple-700 bg-purple-900/60">
              <h4 className="font-semibold text-purple-100 mb-2">Process Timeline</h4>
              <div className="text-sm space-y-2 text-purple-200">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>Initial case submission through eFile Portal</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>Online hearing scheduling (video/phone)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>Final decision within 21-30 days</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>80% agreement rate</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="rapidRulingCompanyEmail" className="text-purple-100 font-medium">
                  Company Email for Service
                </Label>
                <Input
                  id="rapidRulingCompanyEmail"
                  type="email"
                  value={contractData.rapidRulingCompanyEmail || ''}
                  onChange={(e) => updateContractData('rapidRulingCompanyEmail', e.target.value)}
                  placeholder="company@example.com"
                  className="mt-1 bg-purple-900/40 text-purple-100 border-purple-700 focus:border-purple-400"
                />
              </div>
              <div>
                <Label htmlFor="rapidRulingWorkerEmail" className="text-purple-100 font-medium">
                  {workerLabel} Email for Service
                </Label>
                <Input
                  id="rapidRulingWorkerEmail"
                  type="email"
                  value={contractData.rapidRulingWorkerEmail || ''}
                  onChange={(e) => updateContractData('rapidRulingWorkerEmail', e.target.value)}
                  placeholder="worker@example.com"
                  className="mt-1 bg-purple-900/40 text-purple-100 border-purple-700 focus:border-purple-400"
                />
              </div>
            </div>

            <div className="bg-blue-900/80 p-3 rounded-lg border border-blue-700">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-200 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-100">
                  <strong>Rapid Ruling Clause:</strong> This will automatically include the complete Rapid
                  Ruling arbitration clause in your contract, providing legally binding dispute resolution
                  with transparent costs and expedited timelines.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* People's Court config */}
      {method === 'peoples-court' && (
        <Card className="bg-cyan-950/80 border-cyan-700">
          <CardHeader>
            <CardTitle className="text-cyan-100 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              People&apos;s Court Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg border border-cyan-700 bg-cyan-950/60">
              <h4 className="font-semibold text-cyan-100 mb-2">Cost Structure</h4>
              <ul className="text-sm space-y-1 text-cyan-50">
                <li>• AI-only arbitration — 5.67% of the amount in dispute ($1.67 minimum).</li>
                <li>• AI-assisted human arbitration — $310 + 5.67%.</li>
                <li>• Optional human appeal — 15.67% ($520 minimum), paid by the appealing party.</li>
                <li>• All tiers include a reasoned written decision. No hourly arbitrator fees or answer fees.</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg border border-cyan-700 bg-cyan-950/60">
              <h4 className="font-semibold text-cyan-100 mb-2">Process Timeline</h4>
              <div className="text-sm space-y-2 text-cyan-100">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300 mt-0.5 flex-shrink-0" />
                  <span>
                    File claim and confirm procedure online at{' '}
                    <a
                      href="https://peoplescourt.ai/intake"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 text-cyan-200 inline-flex items-center gap-1"
                    >
                      peoplescourt.ai/intake
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>Up to 7 days each for answer, simultaneous evidence, and rebuttal</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>24 hours to confirm the evidentiary record. No hearings</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>Final decisions within 28 days</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>Optional human appeal within 7 days of the decision, unless waived</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <Label className="text-cyan-100 font-medium">Procedure</Label>
                <RadioGroup
                  value={contractData.peoplesCourtProcedure || 'choose-when-filed'}
                  onValueChange={(value) => updateContractData('peoplesCourtProcedure', value)}
                  className="mt-2 space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ai-only" id="pc-ai-only" />
                    <Label htmlFor="pc-ai-only" className="text-cyan-50 cursor-pointer">
                      AI-only
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ai-assisted-human" id="pc-ai-human" />
                    <Label htmlFor="pc-ai-human" className="text-cyan-50 cursor-pointer">
                      AI-assisted human
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="choose-when-filed" id="pc-choose" />
                    <Label htmlFor="pc-choose" className="text-cyan-50 cursor-pointer">
                      Choose when filed
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="peoplesCourtClientEmail" className="text-cyan-100 font-medium">
                  Client Email for Service
                </Label>
                <Input
                  id="peoplesCourtClientEmail"
                  type="email"
                  value={contractData.peoplesCourtClientEmail || ''}
                  onChange={(e) => updateContractData('peoplesCourtClientEmail', e.target.value)}
                  placeholder="client@example.com"
                  className="mt-1 bg-cyan-950/40 text-cyan-50 border-cyan-700 focus:border-cyan-400"
                />
              </div>
              <div>
                <Label htmlFor="peoplesCourtContractorEmail" className="text-cyan-100 font-medium">
                  {workerLabel} Email for Service
                </Label>
                <Input
                  id="peoplesCourtContractorEmail"
                  type="email"
                  value={contractData.peoplesCourtContractorEmail || ''}
                  onChange={(e) => updateContractData('peoplesCourtContractorEmail', e.target.value)}
                  placeholder="contractor@example.com"
                  className="mt-1 bg-cyan-950/40 text-cyan-50 border-cyan-700 focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="bg-blue-900/80 p-3 rounded-lg border border-blue-700">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-200 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-100">
                  <strong>People&apos;s Court Clause:</strong> Your contract will include binding arbitration
                  administered by People&apos;s Court (
                  <a
                    href="https://peoplescourt.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    peoplescourt.ai
                  </a>
                  ), with intake at{' '}
                  <a
                    href="https://peoplescourt.ai/intake"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    peoplescourt.ai/intake
                  </a>
                  .
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Custom Arbitration */}
      {method === 'custom-arbitration' && (
        <Card className="bg-orange-900/80 border-orange-700">
          <CardHeader>
            <CardTitle className="text-orange-100">Custom Arbitration Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="arbitrationState" className="text-orange-100">
                  State for Arbitration Law
                </Label>
                <select
                  id="arbitrationState"
                  value={contractData.arbitrationState || ''}
                  onChange={(e) => updateContractData('arbitrationState', e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-orange-700 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 bg-orange-900/40 text-orange-100"
                >
                  <option value="">Select State...</option>
                  {STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="arbitrationCounty" className="text-orange-100">
                  County for Arbitration
                </Label>
                <Input
                  id="arbitrationCounty"
                  value={contractData.arbitrationCounty || ''}
                  onChange={(e) => updateContractData('arbitrationCounty', e.target.value)}
                  placeholder="e.g., Dallas County"
                  className="mt-1 bg-orange-900/40 text-orange-100 border-orange-700 focus:border-orange-400"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="arbitrationRules" className="text-orange-100">
                Arbitration Rules
              </Label>
              <Textarea
                id="arbitrationRules"
                value={contractData.arbitrationRules || ''}
                onChange={(e) => updateContractData('arbitrationRules', e.target.value)}
                placeholder="Specify arbitration rules, procedures, and any special requirements..."
                rows={3}
                className="mt-1 bg-orange-900/40 text-orange-100 border-orange-700 focus:border-orange-400"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Traditional Court */}
      {method === 'court' && (
        <Card className="bg-blue-900/80 border-blue-700">
          <CardHeader>
            <CardTitle className="text-blue-100">Court Jurisdiction Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="courtState" className="text-blue-100">
                  Governing Law State
                </Label>
                <select
                  id="courtState"
                  value={contractData.governingState || ''}
                  onChange={(e) => updateContractData('governingState', e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-blue-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-900/40 text-blue-100"
                >
                  <option value="">Select State...</option>
                  {STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="courtCounty" className="text-blue-100">
                  Court County
                </Label>
                <Input
                  id="courtCounty"
                  value={contractData.courtCounty || ''}
                  onChange={(e) => updateContractData('courtCounty', e.target.value)}
                  placeholder="e.g., Alameda County"
                  className="mt-1 bg-blue-900/40 text-blue-100 border-blue-700 focus:border-blue-400"
                />
              </div>
            </div>
            <div className="bg-yellow-900/80 p-3 rounded-lg border border-yellow-700">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-200 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-yellow-100">
                  <strong>Note:</strong> Traditional court proceedings typically involve higher costs,
                  longer timelines, and more complex procedures. Consider mediation or arbitration for
                  faster, more cost-effective dispute resolution.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        <Label htmlFor="additionalDisputeTerms" className="text-slate-200">
          Additional Dispute Resolution Terms (Optional)
        </Label>
        <Textarea
          id="additionalDisputeTerms"
          value={contractData.additionalDisputeTerms || ''}
          onChange={(e) => updateContractData('additionalDisputeTerms', e.target.value)}
          placeholder="Any additional terms, conditions, or procedures for dispute resolution..."
          rows={3}
          className="bg-slate-800 text-slate-100 border-slate-700 focus:border-blue-500"
        />
      </div>
    </div>
  );
};

export default DisputeResolutionForm;
