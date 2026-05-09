/**
 * VERSION CONTROL COMPONENT
 * Manages course and lesson versions with comparison and restore functionality
 */

import React, { useState, useEffect } from 'react';
import { 
    GitBranch, GitCompare, History, RotateCcw, Eye, 
    Calendar, User, FileText, ChevronDown, ChevronRight,
    Clock, CheckCircle, AlertCircle, Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import type { 
    CourseVersion, 
    LessonVersion,
    ReviewStatus
} from '../../../../../../types/lesson-builder.types';

interface VersionControlProps {
    currentVersion: string;
    versions: CourseVersion[];
    onSwitchVersion?: (version: string) => void;
    onCompareVersions?: (v1: string, v2: string) => void;
    onRestoreVersion?: (version: string) => void;
}

export const VersionControl: React.FC<VersionControlProps> = ({
    currentVersion,
    versions,
    onSwitchVersion,
    onCompareVersions,
    onRestoreVersion
}) => {
    const [expandedVersions, setExpandedVersions] = useState<Set<string>>(new Set());
    const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);
    const [isComparing, setIsComparing] = useState(false);
    const [comparisonMode, setComparisonMode] = useState(false);

    const toggleVersionExpansion = (versionId: string) => {
        const newExpanded = new Set(expandedVersions);
        if (newExpanded.has(versionId)) {
            newExpanded.delete(versionId);
        } else {
            newExpanded.add(versionId);
        }
        setExpandedVersions(newExpanded);
    };

    const handleVersionSelect = (versionId: string) => {
        if (comparisonMode) {
            if (selectedForComparison.includes(versionId)) {
                setSelectedForComparison(prev => prev.filter(v => v !== versionId));
            } else if (selectedForComparison.length < 2) {
                setSelectedForComparison(prev => [...prev, versionId]);
            } else {
                toast.error('Chá có thá thá so sánh 2 phiên án');
            }
        } else {
            if (onSwitchVersion) {
                onSwitchVersion(versionId);
            }
        }
    };

    const handleCompare = () => {
        if (selectedForComparison.length !== 2) {
            toast.error('Vui lòng chá 2 phiên án');
            return;
        }
        setIsComparing(true);
        if (onCompareVersions) {
            onCompareVersions(selectedForComparison[0], selectedForComparison[1]);
        }
        setTimeout(() => {
            setIsComparing(false);
            setComparisonMode(false);
            setSelectedForComparison([]);
        }, 2000);
    };

    const handleRestore = (versionId: string) => {
        if (onRestoreVersion) {
            onRestoreVersion(versionId);
        }
    };

    const getVersionStatusIcon = (version: CourseVersion) => {
        if (version.is_current) {
            return <CheckCircle className="w-4 h-4 text-green-500" />;
        }
        if (version.review_status?.status === 'pending') {
            return <Clock className="w-4 h-4 text-yellow-500" />;
        }
        if (version.review_status?.status === 'rejected') {
            return <AlertCircle className="w-4 h-4 text-red-500" />;
        }
        return <FileText className="w-4 h-4 text-slate-400" />;
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            {/* Header */}
            <div className="p-4 border-b border-slate-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <GitBranch className="w-5 h-5 text-purple-600" />
                        <h3 className="font-semibold text-slate-800">Version Control</h3>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                            {versions.length} versions
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        {!comparisonMode ? (
                            <button
                                onClick={() => setComparisonMode(true)}
                                disabled={versions.length < 2}
                                className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm hover:bg-slate-200 transition-colors flex items-center gap-2 disabled:opacity-50"
                            >
                                <GitCompare className="w-3 h-3" />
                                Compare
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handleCompare}
                                    disabled={selectedForComparison.length !== 2 || isComparing}
                                    className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                                >
                                    {isComparing ? (
                                        <Loader2 className="w-3 h-3 animate-spin" />
                                    ) : (
                                        <Eye className="w-3 h-3" />
                                    )}
                                    Compare ({selectedForComparison.length}/2)
                                </button>
                                <button
                                    onClick={() => {
                                        setComparisonMode(false);
                                        setSelectedForComparison([]);
                                    }}
                                    className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm hover:bg-slate-200 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Versions List */}
            <div className="divide-y divide-slate-100">
                {versions.map((version) => (
                    <div key={version.version} className="group">
                        {/* Version Header */}
                        <div
                            className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                                version.is_current ? 'bg-purple-50 border-l-4 border-purple-500' : ''
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 flex-1">
                                    <button
                                        onClick={() => toggleVersionExpansion(version.version)}
                                        className="p-1 hover:bg-slate-200 rounded transition-colors"
                                    >
                                        {expandedVersions.has(version.version) ? (
                                            <ChevronDown className="w-4 h-4 text-slate-600" />
                                        ) : (
                                            <ChevronRight className="w-4 h-4 text-slate-600" />
                                        )}
                                    </button>
                                    
                                    <div className="flex items-center gap-2">
                                        {getVersionStatusIcon(version)}
                                        <span className="font-medium text-slate-800">
                                            {version.version}
                                        </span>
                                        {version.is_current && (
                                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                                Current
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-4 text-sm text-slate-600">
                                        <div className="flex items-center gap-1">
                                            <User className="w-3 h-3" />
                                            {version.created_by}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {formatDate(version.created_at)}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {comparisonMode && (
                                        <input
                                            type="checkbox"
                                            checked={selectedForComparison.includes(version.version)}
                                            onChange={() => handleVersionSelect(version.version)}
                                            className="rounded text-purple-600"
                                        />
                                    )}
                                    
                                    {!comparisonMode && !version.is_current && (
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                            <button
                                                onClick={() => handleVersionSelect(version.version)}
                                                className="p-1.5 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors"
                                                title="Switch to this version"
                                            >
                                                <RotateCcw className="w-3 h-3" />
                                            </button>
                                            <button
                                                onClick={() => handleRestore(version.version)}
                                                className="p-1.5 bg-slate-100 text-slate-700 rounded hover:bg-slate-200 transition-colors"
                                                title="Restore this version"
                                            >
                                                <History className="w-3 h-3" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Change Log Preview */}
                            {version.change_log && !expandedVersions.has(version.version) && (
                                <div className="mt-2 pl-8">
                                    <p className="text-sm text-slate-600 line-clamp-2">
                                        {version.change_log}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Expanded Details */}
                        {expandedVersions.has(version.version) && (
                            <div className="px-4 pb-4 pl-12">
                                {version.change_log && (
                                    <div className="mb-4">
                                        <h4 className="text-sm font-medium text-slate-700 mb-2">Change Log</h4>
                                        <div className="p-3 bg-slate-50 rounded-lg">
                                            <p className="text-sm text-slate-600 whitespace-pre-wrap">
                                                {version.change_log}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {version.review_status && (
                                    <div className="mb-4">
                                        <h4 className="text-sm font-medium text-slate-700 mb-2">Review Status</h4>
                                        <div className="p-3 bg-slate-50 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className={`px-2 py-1 text-xs rounded-full ${
                                                    version.review_status.status === 'approved' 
                                                        ? 'bg-green-100 text-green-700'
                                                        : version.review_status.status === 'rejected'
                                                        ? 'bg-red-100 text-red-700'
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                    {version.review_status.status}
                                                </span>
                                                {version.review_status.reviewed_by && (
                                                    <span className="text-xs text-slate-600">
                                                        by {version.review_status.reviewed_by}
                                                    </span>
                                                )}
                                                {version.review_status.reviewed_at && (
                                                    <span className="text-xs text-slate-600">
                                                        at {formatDate(version.review_status.reviewed_at)}
                                                    </span>
                                                )}
                                            </div>
                                            {version.review_status.feedback && (
                                                <p className="text-sm text-slate-600">
                                                    {version.review_status.feedback}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* AI Review */}
                                {version.review_status?.ai_review && (
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-700 mb-2">AI Review</h4>
                                        <div className="p-3 bg-blue-50 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-sm font-medium text-blue-700">
                                                    Score: {version.review_status.ai_review.score}/100
                                                </span>
                                                <span className={`px-2 py-0.5 text-xs rounded-full ${
                                                    version.review_status.ai_review.approved
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                    {version.review_status.ai_review.approved ? 'Approved' : 'Needs Review'}
                                                </span>
                                            </div>
                                            
                                            {version.review_status.ai_review.issues.length > 0 && (
                                                <div className="mb-2">
                                                    <p className="text-xs font-medium text-blue-700 mb-1">Issues:</p>
                                                    <ul className="text-xs text-blue-600 space-y-1">
                                                        {version.review_status.ai_review.issues.slice(0, 3).map((issue, index) => (
                                                            <li key={index} className="flex items-start gap-1">
                                                                <span className="text-red-500">·</span>
                                                                <span>{issue.description}</span>
                                                            </li>
                                                        ))}
                                                        {version.review_status.ai_review.issues.length > 3 && (
                                                            <li className="text-blue-600">
                                                                +{version.review_status.ai_review.issues.length - 3} more...
                                                            </li>
                                                        )}
                                                    </ul>
                                                </div>
                                            )}

                                            {version.review_status.ai_review.suggestions.length > 0 && (
                                                <div>
                                                    <p className="text-xs font-medium text-blue-700 mb-1">Suggestions:</p>
                                                    <ul className="text-xs text-blue-600 space-y-1">
                                                        {version.review_status.ai_review.suggestions.slice(0, 2).map((suggestion, index) => (
                                                            <li key={index} className="flex items-start gap-1">
                                                                <span className="text-green-500">·</span>
                                                                <span>{suggestion.description}</span>
                                                            </li>
                                                        ))}
                                                        {version.review_status.ai_review.suggestions.length > 2 && (
                                                            <li className="text-blue-600">
                                                                +{version.review_status.ai_review.suggestions.length - 2} more...
                                                            </li>
                                                        )}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {versions.length === 0 && (
                <div className="p-8 text-center">
                    <GitBranch className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="font-medium text-slate-800 mb-2">No versions yet</h3>
                    <p className="text-sm text-slate-600">
                        Create your first version to start tracking changes
                    </p>
                </div>
            )}
        </div>
    );
};
